// Load environment variables
require("dotenv").config();

const AWS = require("aws-sdk");
const dynamoDb = new AWS.DynamoDB.DocumentClient();
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const twilio = require("twilio")(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_API_KEY,
  { accountSid: process.env.TWILIO_ACCOUNT_SID }
);

// Helper: Get property from DynamoDB
async function getProperty(propertyId) {
  try {
    const result = await dynamoDb.get({
      TableName: process.env.PROPERTIES_TABLE,
      Key: { propertyId }
    }).promise();
    
    return result.Item;
  } catch (error) {
    console.error('Error fetching property:', error);
    return null;
  }
}

// Helper: Get all properties from DynamoDB
async function getAllProperties() {
  try {
    const result = await dynamoDb.scan({
      TableName: process.env.PROPERTIES_TABLE
    }).promise();
    
    return result.Items || [];
  } catch (error) {
    console.error('Error fetching properties:', error);
    return [];
  }
}

// Calculate dynamic pricing based on property rules
function calculateTotalPrice(property, checkIn, checkOut, numGuests = 1) {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
  
  let total = 0;
  
  // Calculate price for each night with weekend pricing
  for (let i = 0; i < nights; i++) {
    const currentDate = new Date(checkInDate);
    currentDate.setDate(checkInDate.getDate() + i);
    const isWeekend = currentDate.getDay() === 5 || currentDate.getDay() === 6; // Fri or Sat
    
    let nightlyRate = property.basePrice;
    if (isWeekend && property.weekendMultiplier) {
      nightlyRate *= property.weekendMultiplier;
    }
    
    total += nightlyRate;
  }
  
  // Apply length-of-stay discounts
  if (nights >= 28 && property.monthlyDiscount) {
    total *= property.monthlyDiscount;
  } else if (nights >= 7 && property.weeklyDiscount) {
    total *= property.weeklyDiscount;
  }
  
  // Add cleaning fee
  if (property.cleaningFee) {
    total += property.cleaningFee;
  }
  
  return Math.round(total);
}

// Helper functions
async function sendConfirmationEmail(email, bookingId, guestName, dates, totalPrice) {
  try {
    const nights = Math.ceil((new Date(dates.checkOut) - new Date(dates.checkIn)) / (1000 * 60 * 60 * 24));
    
    const msg = {
      to: email,
      from: process.env.SENDGRID_VERIFIED_SENDER || "test@propertyhub.com",
      subject: "🎉 Your PropertyHub Booking is Confirmed!",
      html: `
        <h2>Booking Confirmed!</h2>
        <p>Dear ${guestName},</p>
        <p>Your booking has been confirmed.</p>
        <p><strong>Booking ID:</strong> ${bookingId}</p>
        <p><strong>Dates:</strong> ${dates.checkIn} to ${dates.checkOut} (${nights} nights)</p>
        <p><strong>Total Price:</strong> $${totalPrice}</p>
        <p>Thank you for choosing PropertyHub!</p>
      `,
    };
    await sgMail.send(msg);
    console.log("✅ Email sent successfully");
  } catch (error) {
    console.log("❌ Email error:", error.message);
  }
}

async function sendConfirmationSMS(phoneNumber, bookingId) {
  try {
    const message = await twilio.messages.create({
      body: `🚀 PropertyHub: Your booking is confirmed! Booking ID: ${bookingId}. Check your email for details.`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phoneNumber,
    });
    console.log("✅ SMS sent successfully:", message.sid);
  } catch (error) {
    console.log("❌ SMS error:", error.message);
  }
}

// Availability check function
async function checkAvailability(propertyId, checkIn, checkOut) {
  console.log(`🔍 Checking availability for property ${propertyId} from ${checkIn} to ${checkOut}`);
  
  try {
    // Query all bookings for this property
    const bookings = await dynamoDb.query({
      TableName: process.env.BOOKINGS_TABLE,
      IndexName: 'propertyDatesIndex',
      KeyConditionExpression: 'propertyId = :propertyId',
      ExpressionAttributeValues: {
        ':propertyId': propertyId
      }
    }).promise();

    console.log(`📊 Found ${bookings.Items.length} existing bookings`);

    // Convert strings to Date objects for comparison
    const requestedCheckIn = new Date(checkIn);
    const requestedCheckOut = new Date(checkOut);

    // Check for overlapping bookings
    const hasConflict = bookings.Items.some(booking => {
      const existingCheckIn = new Date(booking.checkInDate);
      const existingCheckOut = new Date(booking.checkOutDate);
      
      // Check if the requested dates overlap with existing booking
      const conflict = requestedCheckIn < existingCheckOut && requestedCheckOut > existingCheckIn;
      
      if (conflict) {
        console.log(`❌ Conflict found with booking ${booking.bookingId}: ${existingCheckIn} to ${existingCheckOut}`);
      }
      
      return conflict;
    });

    return !hasConflict;
  } catch (error) {
    console.error('Error checking availability:', error);
    // If GSI doesn't exist yet, assume available
    if (error.code === 'ResourceNotFoundException') {
      console.log('GSI not found yet, assuming available');
      return true;
    }
    throw new Error('Failed to check availability');
  }
}

// API Handlers
module.exports.hello = async (event) => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "PropertyHub Backend is running! 🎉",
      timestamp: new Date().toISOString(),
    }),
  };
};

module.exports.listProperties = async (event) => {
  try {
    const properties = await getAllProperties();
    
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Credentials": true,
      },
      body: JSON.stringify(properties),
    };
  } catch (error) {
    console.error('Error listing properties:', error);
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Credentials": true,
      },
      body: JSON.stringify({ error: 'Failed to fetch properties' }),
    };
  }
};

module.exports.getProperty = async (event) => {
  try {
    const propertyId = event.pathParameters?.propertyId;
    
    if (!propertyId) {
      return {
        statusCode: 400,
        headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
        body: JSON.stringify({ error: 'Property ID is required' })
      };
    }

    const property = await getProperty(propertyId);
    
    if (!property) {
      return {
        statusCode: 404,
        headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
        body: JSON.stringify({ error: 'Property not found' })
      };
    }

    return {
      statusCode: 200,
      headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
      body: JSON.stringify(property)
    };
  } catch (error) {
    console.error('Error getting property:', error);
    return {
      statusCode: 500,
      headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
      body: JSON.stringify({ error: 'Failed to fetch property' })
    };
  }
};

module.exports.getAvailability = async (event) => {
  try {
    const propertyId = event.pathParameters?.propertyId;
    
    if (!propertyId) {
      return {
        statusCode: 400,
        headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
        body: JSON.stringify({ error: 'Property ID is required' })
      };
    }

    // Get all bookings for this property
    const bookings = await dynamoDb.query({
      TableName: process.env.BOOKINGS_TABLE,
      IndexName: 'propertyDatesIndex',
      KeyConditionExpression: 'propertyId = :propertyId',
      ExpressionAttributeValues: {
        ':propertyId': propertyId
      }
    }).promise();

    // Return booked dates (frontend can calculate available dates)
    const bookedDates = bookings.Items.map(booking => ({
      checkIn: booking.checkInDate,
      checkOut: booking.checkOutDate
    }));

    return {
      statusCode: 200,
      headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
      body: JSON.stringify({
        propertyId,
        bookedDates,
        message: `Found ${bookedDates.length} booked periods`
      })
    };
  } catch (error) {
    console.error('Error in getAvailability:', error);
    // If GSI doesn't exist yet, return empty booked dates
    if (error.code === 'ResourceNotFoundException') {
      return {
        statusCode: 200,
        headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
        body: JSON.stringify({
          propertyId,
          bookedDates: [],
          message: 'No bookings found (GSI not ready)'
        })
      };
    }
    
    return {
      statusCode: 500,
      headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
      body: JSON.stringify({ error: error.message })
    };
  }
};

module.exports.createBooking = async (event) => {
  console.log('📦 Received booking request:', JSON.stringify(event, null, 2));
  
  try {
    const data = JSON.parse(event.body);
    console.log('📝 Parsed booking data:', data);
    
    // Validate required fields
    if (!data.propertyId || !data.dates?.checkIn || !data.dates?.checkOut) {
      return {
        statusCode: 400,
        headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
        body: JSON.stringify({ error: 'Missing required fields: propertyId, dates.checkIn, dates.checkOut' })
      };
    }

    // Get property details for pricing
    const property = await getProperty(data.propertyId);
    if (!property) {
      return {
        statusCode: 404,
        headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
        body: JSON.stringify({ error: 'Property not found' })
      };
    }

    // Check availability
    const isAvailable = await checkAvailability(data.propertyId, data.dates.checkIn, data.dates.checkOut);
    
    if (!isAvailable) {
      return {
        statusCode: 409,
        headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
        body: JSON.stringify({ 
          error: 'Sorry, these dates are no longer available. Please select different dates.',
          code: 'DATES_UNAVAILABLE'
        })
      };
    }

    console.log('✅ Dates are available, creating booking...');
    
    // Calculate dynamic pricing
    const totalPrice = calculateTotalPrice(
      property, 
      data.dates.checkIn, 
      data.dates.checkOut, 
      data.numGuests || 1
    );
    
    const bookingId = 'BK' + Date.now();
    
    const booking = {
      bookingId,
      propertyId: data.propertyId,
      guestEmail: data.guestEmail,
      guestName: data.guestName,
      guestPhone: data.guestPhone || '+1234567890',
      checkInDate: data.dates.checkIn,
      checkOutDate: data.dates.checkOut,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      totalPrice: totalPrice,
      numGuests: data.numGuests || 1
    };

    console.log('💾 Saving booking to DynamoDB:', booking);

    // Save to DynamoDB
    await dynamoDb.put({
      TableName: process.env.BOOKINGS_TABLE,
      Item: booking
    }).promise();

    console.log('✅ Booking saved to DynamoDB');

    // Send confirmation email
    await sendConfirmationEmail(
      data.guestEmail, 
      bookingId, 
      data.guestName, 
      data.dates,
      totalPrice
    );

    // Send confirmation SMS
    await sendConfirmationSMS(data.guestPhone || '+1234567890', bookingId);

    // Create Stripe invoice
    const customer = await stripe.customers.create({
      email: data.guestEmail,
      name: data.guestName,
    });

    const invoice = await stripe.invoices.create({
      customer: customer.id,
      collection_method: 'send_invoice', 
      days_until_due: 30,
    });

    // Add invoice line item with actual amount
    await stripe.invoiceItems.create({
      customer: customer.id,
      invoice: invoice.id,
      amount: totalPrice * 100, // Convert to cents
      currency: 'usd',
      description: `Booking ${bookingId} for ${data.dates.checkIn} to ${data.dates.checkOut}`
    });

    // Finalize invoice
    await stripe.invoices.finalizeInvoice(invoice.id);

    console.log('✅ Stripe invoice created and finalized:', invoice.id);

    return {
      statusCode: 200,
      headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
      body: JSON.stringify({
        booking: {
          bookingId: booking.bookingId,
          propertyId: booking.propertyId,
          guestEmail: booking.guestEmail,
          guestName: booking.guestName,
          dates: {
            checkIn: booking.checkInDate,
            checkOut: booking.checkOutDate
          },
          status: booking.status,
          totalPrice: booking.totalPrice,
          createdAt: booking.createdAt,
          numGuests: booking.numGuests
        },
        invoiceId: invoice.id,
        customerId: customer.id,
        message: 'Booking confirmed! Email and SMS sent. Invoice created.'
      })
    };
  } catch (error) {
    console.log('❌ ERROR in createBooking:', error);
    
    return {
      statusCode: 500,
      headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Credentials': true },
      body: JSON.stringify({ 
        error: error.message,
        code: 'BOOKING_FAILED'
      })
    };
  }
};