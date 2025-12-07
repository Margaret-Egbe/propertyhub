const AWS = require('aws-sdk');

// Configure AWS region
AWS.config.update({
  region: 'us-east-1'
});

const dynamoDb = new AWS.DynamoDB.DocumentClient();

// Sample properties with dynamic pricing and multiple images
const properties = [
  {
    propertyId: "1",
    name: "Luxury Apartment Downtown",
    location: "New York, NY",
    description: "Experience elevated city living in this beautifully designed luxury apartment located in the very heart of downtown. Floor-to-ceiling windows fill the space with natural light while offering sweeping, unobstructed views of the city skyline—breathtaking both day and night. Inside, you'll find a spacious open-concept layout, premium furnishings, and high-end finishes crafted for comfort and sophistication. Enjoy access to exclusive amenities including a rooftop lounge, a state-of-the-art fitness center, and 24/7 concierge services. Whether you’re here for business or leisure, this apartment blends convenience, elegance, and modern luxury for an unforgettable stay.",
    basePrice: 200,
    weekendMultiplier: 1.5,
    weeklyDiscount: 0.9,
    monthlyDiscount: 0.8,
    cleaningFee: 75,
    minNights: 2,
    maxNights: 30,
    images: [
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764518189/istockphoto-1150545984-612x612_ylnlwj.jpg",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764516996/istockphoto-1768884488-612x612_wndhbk.jpg",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764518190/istockphoto-1456467039-612x612_jagmr7.jpg"

    ],
    amenities: ["WiFi", "Pool", "Gym", "Air Conditioning", "Parking", "Elevator"],
    host: {
      name: "Sarah Johnson",
      joined: "2020-03-15",
      superhost: true
    },
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    available: true,
    rating: 4.9,
    reviews: 127,
    policies: {
    checkIn: "3:00 PM - 12:00 PM",
    checkOut: "11:00 AM",
    cancellation: "Free cancellation up to 14 days before check-in. 50% refund if canceled 7-14 days before check-in. No refund within 7 days of check-in.",
    houseRules: [
      "No smoking anywhere on the property",
      "No parties or events without prior approval",
      "Quiet hours from 10:00 PM to 8:00 AM",
      "Maximum 4 guests (including children and infants)",
      "No pets allowed",
      "Shoes off inside the apartment",
      "Please respect neighbors and keep noise levels reasonable",
      "Commercial photography/videography requires prior approval"
    ],
    additionalFees: [
      {
        name: "Cleaning Fee",
        amount: 75,
        description: "One-time fee for professional cleaning"
      },
      {
        name: "Security Deposit",
        amount: 200,
        description: "Refundable deposit held for incidentals"
      },
      {
        name: "City Tourism Tax",
        amount: 15,
        description: "Mandatory city tax per night"
      }
    ],
    safety: [
      "Smoke detectors and carbon monoxide detectors installed",
      "First aid kit available",
      "Emergency contact numbers provided",
      "Secure building with 24/7 concierge",
      "Fire extinguisher in kitchen",
      "Emergency exit map on back of bedroom door"
    ],
    accessibility: [
      "Elevator access to all floors",
      "Wheelchair accessible building entrance",
      "Step-free access to common areas",
      "Wide doorways (32 inches)",
      "Grab bars in bathroom"
    ]
  }
  },
  {
    propertyId: "2",
    name: "Beach House with Ocean View",
    location: "Paris, France",
    description: "Immerse yourself in coastal paradise at this breathtaking beachfront home that offers direct access to the ocean and endless shoreline views. Wake up to the sound of waves and enjoy your mornings on a private sun deck overlooking the water. The interior features bright, airy rooms with modern décor, spacious living areas, and floor-to-ceiling glass doors that seamlessly blend indoor and outdoor spaces. A private pool, outdoor dining area, and fully equipped chef’s kitchen make this home perfect for families, groups, or romantic getaways. Every detail—from the plush bedding to the curated amenities—has been designed to provide the ultimate beachside retreat.",
    basePrice: 350,
    weekendMultiplier: 1.6,
    weeklyDiscount: 0.85,
    monthlyDiscount: 0.75,
    cleaningFee: 120,
    minNights: 3,
    maxNights: 60,
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764516995/istockphoto-1456822788-612x612_bvscss.jpg",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764516995/istockphoto-1457915862-612x612_qm6zfy.jpg"
    ],
    amenities: ["WiFi", "Private Pool", "Beach Access", "Parking", "Air Conditioning", "Hot Tub"],
    host: {
      name: "Mike Rodriguez",
      joined: "2019-07-22",
      superhost: true
    },
    bedrooms: 4,
    bathrooms: 3,
    maxGuests: 8,
    available: true,
    rating: 4.8,
    reviews: 89,
    policies: {
      checkIn: "3:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation up to 21 days before check-in. 50% refund if canceled 7-21 days before check-in. No refund within 7 days of check-in.",
      houseRules: [
        "No smoking inside the cabin",
        "Campfires only in designated areas",
        "Quiet hours from 10:00 PM to 7:00 AM",
        "Maximum 6 guests",
        "Pets allowed with fee",
        "4WD recommended in winter months"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 60,
          description: "One-time fee for cleaning"
        },
        {
          name: "Security Deposit",
          amount: 300,
          description: "Refundable deposit"
        }
      ],
      safety: [
        "Smoke detectors installed",
        "First aid kit available",
        "Emergency contact numbers provided",
        "Fire extinguisher in kitchen",
        "Bear-safe trash containers"
      ],
      accessibility: [
        "Not wheelchair accessible",
        "Steep driveway",
        "Stairs to entrance"
      ]
    }
  
  },
  {
    propertyId: "3",
    name: "Mountain Cabin Retreat",
    location: "Tokyo, Japan",
    description: "Escape into nature with this charming cabin nestled deep within the mountains, surrounded by towering pines and panoramic views. Curl up by the stone fireplace with a warm drink or step outside to explore nearby hiking trails, hidden viewpoints, and serene natural landscapes. The cabin blends rustic charm with modern comfort, offering a fully equipped kitchen, a peaceful outdoor deck, and large windows that frame the breathtaking scenery. Whether you’re seeking adventure, solitude, or a romantic getaway, this cozy mountain hideaway promises tranquility and unforgettable moments in the heart of nature.",
    basePrice: 180,
    weekendMultiplier: 1.4,
    weeklyDiscount: 0.88,
    monthlyDiscount: 0.78,
    cleaningFee: 60,
    minNights: 2,
    maxNights: 90,
    images: [
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764518189/istockphoto-629625894-612x612_fcpzjx.jpg",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764516995/istockphoto-2053961830-612x612_hqsjlp.jpg",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764516995/istockphoto-1457915862-612x612_qm6zfy.jpg",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764518188/istockphoto-503044702-612x612_o6dq09.jpg"
    ],
    amenities: ["WiFi", "Fireplace", "Mountain View", "Hiking", "Parking", "Kitchen"],
    host: {
      name: "Emily Chen",
      joined: "2021-01-10",
      superhost: false
    },
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    available: true,
    rating: 4.7,
    reviews: 203,
    policies: {
  checkIn: "3:00 PM - 9:00 PM",
  checkOut: "11:00 AM",
  cancellation: "Full refund up to 30 days before arrival. 50% refund up to 15 days prior. No refund within 15 days of check-in.",
  houseRules: [
    "No smoking inside the cabin",
    "No parties or events",
    "Maximum 4 guests allowed",
    "Quiet hours from 9:00 PM to 7:00 AM",
    "Do not leave food exposed — wildlife is nearby",
    "Fireplace must be used responsibly",
    "No cutting or disturbing surrounding vegetation",
    "Pets allowed with prior approval"
  ],
  additionalFees: [
    {
      name: "Cleaning Fee",
      amount: 90,
      description: "Includes fireplace clean-out and linens"
    },
    {
      name: "Security Deposit",
      amount: 150,
      description: "Refundable after checkout"
    }
  ],
  safety: [
    "Fire extinguisher and smoke detectors installed",
    "Carbon monoxide detector near fireplace",
    "Emergency flashlight and lanterns provided",
    "Detailed mountain safety instructions available",
    "Outdoor steps have anti-slip coating"
  ],
  accessibility: [
    "Parking adjacent to cabin",
    "One small step at entry",
    "Ground-level layout for main spaces",
    "Wide hallways",
    "Lever-style door handles"
  ]
}

  },
  {
    propertyId: "4",
    name: "Modern Studio in City Center",
    location: "New York, NY",
    description: "Discover the perfect blend of style and convenience in this beautifully curated studio apartment located in the vibrant heart of the city. Though compact, the space is thoughtfully designed with chic furnishings, a comfortable sleeping area, and modern amenities that provide everything you need for a seamless stay. Step outside and you’re instantly immersed in the city’s best restaurants, entertainment spots, shopping districts, and cultural attractions—all just a short walk away. Ideal for solo travelers, couples, or remote workers, this studio offers comfort, efficiency, and unmatched access to the energy of the city.",
    basePrice: 120,
    weekendMultiplier: 1.3,
    weeklyDiscount: 0.92,
    monthlyDiscount: 0.82,
    cleaningFee: 45,
    minNights: 1,
    maxNights: 45,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764518188/istockphoto-1765363686-612x612_m5kyhh.jpg",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764518189/istockphoto-1158770746-612x612_ldjceu.jpg"
    ],
    amenities: ["WiFi", "City View", "Elevator", "Air Conditioning", "Public Transport"],
    host: {
      name: "Alex Thompson",
      joined: "2022-05-18",
      superhost: true
    },
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    available: true,
    rating: 4.6,
    reviews: 56,
    policies: {
  checkIn: "2:00 PM - 11:00 PM",
  checkOut: "10:00 AM",
  cancellation: "Free cancellation up to 7 days before arrival. 50% refund up to 3 days before arrival. No refund within 3 days of check-in.",
  houseRules: [
    "No smoking or vaping",
    "No parties or gatherings",
    "Maximum 2 guests allowed",
    "No pets allowed",
    "Respect neighbors — this is a mixed residential building",
    "No loud music after 9:00 PM",
    "Commercial content creation requires approval",
    "Dispose of trash in designated hallway bins"
  ],
  additionalFees: [
    {
      name: "Cleaning Fee",
      amount: 60,
      description: "Covers linens, sanitation, and general cleaning"
    },
    {
      name: "City Service Fee",
      amount: 10,
      description: "Daily mandatory city service and sanitation charge"
    }
  ],
  safety: [
    "Smoke detectors installed",
    "Fire extinguisher under the kitchen sink",
    "Secure building with controlled access",
    "Emergency contact details provided",
    "Lockbox for keyless entry"
  ],
  accessibility: [
    "Elevator access to the floor",
    "Step-free entry to apartment",
    "Well-lit hallways",
    "Accessible-height light switches",
    "Shower with handheld sprayer"
  ]
}

  },
  {
    propertyId: "5",
    name: "Lakeside Villa with Private Dock",
    location: "Beijing, China",
    description: "Indulge in a serene lakeside escape at this expansive villa featuring stunning water views and exclusive access to a private dock. Perfect for families and groups, the villa offers multiple living spaces, beautifully furnished bedrooms, and large windows that invite natural light and peaceful lake vistas. Spend your days swimming, kayaking, fishing, or simply relaxing by the water. The outdoor terrace is perfect for sunset dinners, while the fully equipped kitchen and entertainment areas make hosting effortless. Whether seeking adventure or relaxation, this lakeside retreat delivers the ultimate vacation experience.",
    basePrice: 450,
    weekendMultiplier: 1.7,
    weeklyDiscount: 0.8,
    monthlyDiscount: 0.7,
    cleaningFee: 150,
    minNights: 4,
    maxNights: 30,
    images: [
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=800",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764516995/istockphoto-2209779864-612x612_wsyctv.jpg"
    ],
    amenities: ["WiFi", "Private Dock", "Lake Access", "Hot Tub", "Fireplace", "BBQ", "Parking"],
    host: {
      name: "Robert Wilson",
      joined: "2018-11-05",
      superhost: true
    },
    bedrooms: 5,
    bathrooms: 4,
    maxGuests: 10,
    available: true,
    rating: 4.9,
    reviews: 167,
    policies: {
  checkIn: "4:00 PM - 8:00 PM",
  checkOut: "11:00 AM",
  cancellation: "Full refund up to 21 days before check-in. 50% refund up to 10 days before. No refund within 10 days.",
  houseRules: [
    "No smoking inside the villa",
    "No parties unless approved in advance",
    "Maximum 8 guests allowed",
    "Children must be supervised near the lake",
    "No loud outdoor music after 9:30 PM",
    "Fishing permitted from private dock only",
    "Pets allowed with an additional pet fee",
    "Do not operate boats without proper safety gear"
  ],
  additionalFees: [
    {
      name: "Cleaning Fee",
      amount: 150,
      description: "Includes dock cleaning, linens, and maintenance"
    },
    {
      name: "Security Deposit",
      amount: 350,
      description: "Refundable depending on property condition"
    },
    {
      name: "Lakeside Use Fee",
      amount: 15,
      description: "Daily fee for dock and lake access"
    }
  ],
  safety: [
    "Life jackets available for guests",
    "Smoke and carbon monoxide detectors",
    "Emergency contact booklet provided",
    "Fire extinguisher in kitchen",
    "Slip-resistant surface on dock steps"
  ],
  accessibility: [
    "Paved walkway to entrance",
    "Wide door frames",
    "Ground-floor master bedroom",
    "Step-free access to living room",
    "Accessible patio railing height"
  ]
}

  },
  {
    propertyId: "6",
    name: "Historic Downtown Loft",
    location: "Lagos, Nigeria",
    description: "Step into a stylish fusion of old-world charm and modern comfort in this character-rich loft set within a beautifully preserved historic building. Exposed brick walls, soaring ceilings, and industrial-style beams create a warm, artistic ambiance, while contemporary furnishings and upgraded amenities ensure a luxurious stay. The open floor plan offers plenty of space to relax, work, or entertain. Located in a vibrant neighborhood filled with cafés, boutiques, and cultural gems, this loft is perfect for travelers who appreciate design, history, and a truly unique living experience.",
    basePrice: 220,
    weekendMultiplier: 1.5,
    weeklyDiscount: 0.87,
    monthlyDiscount: 0.77,
    cleaningFee: 80,
    minNights: 2,
    maxNights: 60,
    images: [
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764518212/istockphoto-1363817537-612x612_t4iqjn.jpg",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764516995/istockphoto-2209779864-612x612_wsyctv.jpg",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764518212/istockphoto-1494221275-612x612_qsjvxe.jpg"
    ],
    amenities: ["WiFi", "Historic Building", "Exposed Brick", "Air Conditioning", "City Center", "Parking", "Gym"],
    host: {
      name: "Jennifer Martinez",
      joined: "2019-09-12",
      superhost: true
    },
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    available: true,
    rating: 4.8,
    reviews: 94,
    policies: {
  checkIn: "3:00 PM - 10:00 PM",
  checkOut: "11:00 AM",
  cancellation: "Full refund up to 14 days before arrival. 50% refund up to 5 days before arrival. No refund within 5 days.",
  houseRules: [
    "No smoking or vaping inside the loft",
    "No parties or events due to building regulations",
    "Maximum 3 guests allowed",
    "No pets allowed",
    "Quiet hours from 10:00 PM to 7:00 AM",
    "Respect the historic building structure",
    "Do not remove or alter exposed brick surfaces",
    "No drones or filming in shared courtyard"
  ],
  additionalFees: [
    {
      name: "Cleaning Fee",
      amount: 80,
      description: "Deep cleaning for historic surfaces and textiles"
    },
    {
      name: "Security Deposit",
      amount: 250,
      description: "Refunded after inspection"
    }
  ],
  safety: [
    "Smoke detectors installed",
    "Sprinkler system active",
    "Emergency evacuation map provided",
    "Secure building access",
    "First aid kit available"
  ],
  accessibility: [
    "Elevator access to unit floor",
    "Wide interior doorways",
    "Step-free entrance",
    "Well-lit corridors",
    "Accessible-height bed and seating"
  ]
}

  },
    {
    propertyId: "7",
    name: "Contemporary Sky Tower Apartment",
    location: "Shanghai, China",
    description: "Stay above the city in this sleek high-rise apartment offering breathtaking skyline views and modern luxury. Floor-to-ceiling windows fill the space with natural light, while the open-concept living area provides a perfect blend of comfort and style. Enjoy premium furnishings, a fully equipped kitchen, and access to the building’s exclusive rooftop garden and fitness center. Whether you’re traveling for work or leisure, this apartment ensures a refined and convenient stay in the heart of the city.",
    basePrice: 260,
    weekendMultiplier: 1.6,
    weeklyDiscount: 0.9,
    monthlyDiscount: 0.78,
    cleaningFee: 90,
    minNights: 2,
    maxNights: 45,
    images: [
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800",
      "https://images.unsplash.com/photo-1527030280862-64139fba04ca?w=800",
      "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764518212/istockphoto-1363817537-612x612_t4iqjn.jpg",
      "https://images.unsplash.com/photo-1578894381163-e72c17f89c35?w=800"
    ],
    amenities: ["WiFi", "Rooftop Garden", "Gym", "Air Conditioning", "Elevator", "City View", "Parking"],
    host: {
      name: "Lin Zhao",
      joined: "2020-09-03",
      superhost: true
    },
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    available: true,
    rating: 4.8,
    reviews: 112,
    policies: {
      checkIn: "3:00 PM - 11:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Full refund up to 14 days before check-in. 50% refund up to 7 days before check-in. No refund within 7 days.",
      houseRules: [
        "No smoking inside the apartment",
        "No parties or loud gatherings",
        "Maximum 4 guests",
        "No pets allowed",
        "Quiet hours from 10:00 PM to 7:00 AM",
        "Respect building community rules",
        "Do not hang items outside windows",
        "Commercial photography requires approval"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 90,
          description: "Includes linens and sanitation"
        },
        {
          name: "Security Deposit",
          amount: 250,
          description: "Refundable after checkout inspection"
        }
      ],
      safety: [
        "Smoke detectors installed",
        "Fire extinguisher provided",
        "Emergency contacts available",
        "Secure smart lock entry",
        "24/7 building security"
      ],
      accessibility: [
        "Elevator to all floors",
        "Step-free entrance",
        "Wide doorways",
        "Accessible-height switches",
        "Well-lit hallways"
      ]
    }
  },
  {
    propertyId: "8",
    name: "Traditional Garden Courtyard Home",
    location: "Suzhou, China",
    description: "Experience authentic Chinese architecture in this elegant courtyard home inspired by classical garden design. Wooden beams, stone paths, and tranquil landscaping create a peaceful retreat. Inside, enjoy a perfect blend of tradition and comfort with modern amenities woven into historic charm. Ideal for travelers seeking cultural immersion and serene surroundings.",
    basePrice: 300,
    weekendMultiplier: 1.5,
    weeklyDiscount: 0.88,
    monthlyDiscount: 0.76,
    cleaningFee: 100,
    minNights: 3,
    maxNights: 60,
    images: [
      "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800",
      "https://images.unsplash.com/photo-1532339142463-fd0a8979791b?w=800",
      "https://images.unsplash.com/photo-1578894381163-e72c17f89c35?w=800",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800"
    ],
    amenities: ["WiFi", "Garden", "Tea Room", "Heating", "Kitchen", "Outdoor Seating", "Parking"],
    host: {
      name: "Mei Huang",
      joined: "2017-03-25",
      superhost: false
    },
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    available: true,
    rating: 4.7,
    reviews: 175,
    policies: {
      checkIn: "2:00 PM - 8:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Full refund up to 10 days before check-in. 30% refund within 5–10 days. No refund within 5 days.",
      houseRules: [
        "No smoking inside rooms",
        "Respect traditional decor",
        "Maximum 6 guests",
        "No pets allowed",
        "Quiet hours 9:00 PM - 7:00 AM",
        "No moving antique furniture",
        "Shoes off in indoor areas",
        "No unauthorized events"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 100,
          description: "Garden and home maintenance included"
        },
        {
          name: "Security Deposit",
          amount: 300,
          description: "Refundable if no damages"
        }
      ],
      safety: [
        "Smoke detectors",
        "Fire extinguisher",
        "Emergency flashlight",
        "24/7 neighborhood security",
        "Well-marked exits"
      ],
      accessibility: [
        "Ground-floor layout",
        "Wide outdoor paths",
        "Seating at accessible height",
        "Step-free courtyard entrance",
        "Handrails along walkways"
      ]
    }
  },
  {
    propertyId: "9",
    name: "Zen Lakefront Retreat",
    location: "Hangzhou, China",
    description: "Overlooking a peaceful lake, this calming retreat offers harmony, relaxation, and connection with nature. Enjoy minimalist interiors, large windows, and a private deck ideal for meditation or morning tea. Surrounded by lush greenery, this villa is perfect for guests seeking tranquility.",
    basePrice: 380,
    weekendMultiplier: 1.6,
    weeklyDiscount: 0.86,
    monthlyDiscount: 0.74,
    cleaningFee: 130,
    minNights: 3,
    maxNights: 30,
    images: [
      "https://images.unsplash.com/photo-1505692069463-ef7f54d71d0d?w=800",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800",
      "https://images.unsplash.com/photo-1505692794403-34d4982a5d87?w=800"
    ],
    amenities: ["WiFi", "Lake Access", "Deck", "Tea Station", "Heating", "Fireplace", "Parking"],
    host: {
      name: "Wei Jun",
      joined: "2018-06-14",
      superhost: true
    },
    bedrooms: 3,
    bathrooms: 3,
    maxGuests: 7,
    available: true,
    rating: 4.9,
    reviews: 142,
    policies: {
      checkIn: "3:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Full refund up to 21 days before arrival. 50% refund up to 10 days before. No refund after.",
      houseRules: [
        "No smoking",
        "Maximum 7 guests",
        "Quiet hours 9:00 PM - 8:00 AM",
        "No pets",
        "Lake use only in designated areas",
        "Children must be supervised",
        "No rearranging indoor furniture",
        "No loud music outdoors"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 130,
          description: "Includes deck and fireplace maintenance"
        },
        {
          name: "Security Deposit",
          amount: 350,
          description: "Refundable"
        }
      ],
      safety: [
        "Life jackets provided",
        "Carbon monoxide detector",
        "Smoke detectors",
        "Emergency numbers available",
        "Fire extinguisher"
      ],
      accessibility: [
        "Ground-level master room",
        "Step-free deck access",
        "Wide sliding doors",
        "Accessible seating",
        "Walk-in shower"
      ]
    }
  },
  {
    propertyId: "10",
    name: "City Center Business Suite",
    location: "Guangzhou, China",
    description: "Perfect for business travelers, this bright and modern suite is located just steps from corporate towers, cafés, and transit lines. Featuring ergonomic workspace, fast WiFi, a compact kitchen, and city views, this suite blends convenience with comfort for short or extended stays.",
    basePrice: 180,
    weekendMultiplier: 1.4,
    weeklyDiscount: 0.9,
    monthlyDiscount: 0.8,
    cleaningFee: 60,
    minNights: 2,
    maxNights: 25,
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
      "https://images.unsplash.com/photo-1505691939154-6ad79b58f63a?w=800",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"
    ],
    amenities: ["WiFi", "Workspace", "Air Conditioning", "Elevator", "City View", "Kitchenette"],
    host: {
      name: "Hao Sun",
      joined: "2022-02-21",
      superhost: false
    },
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    available: true,
    rating: 4.6,
    reviews: 78,
    policies: {
      checkIn: "1:00 PM - 11:00 PM",
      checkOut: "10:00 AM",
      cancellation: "Full refund up to 5 days before arrival. No refund within 5 days.",
      houseRules: [
        "No smoking",
        "Maximum 2 guests",
        "No pets",
        "No parties or gatherings",
        "Quiet hours 9:00 PM - 7:00 AM",
        "Keep noise minimal due to business tenants",
        "Trash must be disposed in hallway bins",
        "No commercial filming"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 60,
          description: "Includes linens and workspace cleaning"
        }
      ],
      safety: [
        "Smoke detectors",
        "Fire extinguisher",
        "First aid kit",
        "24/7 building security",
        "Emergency lighting"
      ],
      accessibility: [
        "Elevator access",
        "Step-free entrance",
        "Accessible desk height",
        "Wide hallways",
        "Shower grab bar"
      ]
    }
  },
  {
    propertyId: "11",
    name: "Ocean Breeze Penthouse",
    location: "Lagos, Nigeria",
    description: "Enjoy sweeping ocean views from this upscale penthouse located steps away from the shoreline. The modern open-plan interior includes a gourmet kitchen, spacious living area, and a private balcony perfect for sunset relaxation. Ideal for travelers seeking comfort, luxury, and proximity to the city’s vibrant coastal attractions.",
    basePrice: 320,
    weekendMultiplier: 1.5,
    weeklyDiscount: 0.88,
    monthlyDiscount: 0.78,
    cleaningFee: 110,
    minNights: 3,
    maxNights: 40,
    images: [
      "https://images.unsplash.com/photo-1505691723518-36a3f3a9ab6f?w=800",
      "https://images.unsplash.com/photo-1505691939113-3a8b6b5480a1?w=800",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"
    ],
    amenities: ["WiFi", "Ocean View", "Balcony", "Air Conditioning", "Elevator", "Chef’s Kitchen"],
    host: {
      name: "Amara Obi",
      joined: "2018-12-14",
      superhost: true
    },
    bedrooms: 3,
    bathrooms: 3,
    maxGuests: 6,
    available: true,
    rating: 4.9,
    reviews: 129,
    policies: {
      checkIn: "2:00 PM - 10:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Full refund up to 14 days before check-in. 50% refund up to 7 days. No refund within 7 days.",
      houseRules: [
        "No smoking",
        "Maximum 6 guests",
        "No unauthorized parties",
        "Quiet hours 9:00 PM - 7:00 AM",
        "No pets allowed",
        "Do not leave balcony doors open unattended",
        "Children must be supervised on balcony",
        "No sand-covered items inside"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 110,
          description: "Includes balcony and kitchen maintenance"
        },
        {
          name: "Security Deposit",
          amount: 300,
          description: "Refundable"
        }
      ],
      safety: [
        "Smoke detectors",
        "Fire extinguisher",
        "Carbon monoxide detector",
        "Emergency contacts",
        "Secure building access"
      ],
      accessibility: [
        "Elevator access",
        "Step-free entrance",
        "Wide entry doors",
        "Walk-in shower",
        "Accessible-height balcony railing"
      ]
    }
  },
  {
    propertyId: "12",
    name: "Urban Cozy Studio",
    location: "Abuja, Nigeria",
    description: "This stylish and compact studio apartment offers everything you need for a comfortable stay in the capital city. With chic décor, a small kitchenette, and easy access to restaurants and shops, it’s ideal for solo travelers or couples exploring Abuja.",
    basePrice: 90,
    weekendMultiplier: 1.3,
    weeklyDiscount: 0.93,
    monthlyDiscount: 0.85,
    cleaningFee: 40,
    minNights: 1,
    maxNights: 25,
    images: [
      "https://images.unsplash.com/photo-1527030280862-64139fba04ca?w=800",
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800"
    ],
    amenities: ["WiFi", "Kitchenette", "Air Conditioning", "Parking", "City Access"],
    host: {
      name: "Tunde Adebayo",
      joined: "2021-08-11",
      superhost: false
    },
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    available: true,
    rating: 4.5,
    reviews: 63,
    policies: {
      checkIn: "12:00 PM - 11:00 PM",
      checkOut: "10:00 AM",
      cancellation: "Free cancellation up to 5 days before check-in. No refund within 5 days.",
      houseRules: [
        "No smoking",
        "Maximum 2 guests",
        "No loud music",
        "No pets",
        "Quiet hours 9:00 PM - 7:00 AM",
        "Respect neighbors",
        "No rearranging furniture",
        "Keep kitchenette clean"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 40,
          description: "Covers basic cleaning and linens"
        }
      ],
      safety: [
        "Smoke detectors",
        "First aid kit",
        "Secure building",
        "Emergency numbers provided",
        "Lockbox entry"
      ],
      accessibility: [
        "Ground-floor access",
        "Step-free entry",
        "Accessible bed height",
        "Well-lit hallways",
        "Handheld showerhead"
      ]
    }
  },
  {
    propertyId: "13",
    name: "Nature Resort Cabin",
    location: "Jos, Nigeria",
    description: "Reconnect with nature in this cozy hillside cabin offering mountain views, crisp fresh air, and peaceful surroundings. Perfect for weekend getaways, the cabin includes a fireplace, kitchen, and outdoor seating area for relaxation under the stars.",
    basePrice: 150,
    weekendMultiplier: 1.4,
    weeklyDiscount: 0.9,
    monthlyDiscount: 0.82,
    cleaningFee: 55,
    minNights: 2,
    maxNights: 30,
    images: [
      "https://images.unsplash.com/photo-1505691723518-36a3f3a9ab6f?w=800",
      "https://images.unsplash.com/photo-1505692069463-ef7f54d71d0d?w=800",
      "https://images.unsplash.com/photo-1505692794403-34d4982a5d87?w=800",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800"
    ],
    amenities: ["WiFi", "Fireplace", "Mountain View", "Hiking Trails", "Parking", "Kitchen"],
    host: {
      name: "Grace Musa",
      joined: "2019-11-29",
      superhost: true
    },
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    available: true,
    rating: 4.7,
    reviews: 88,
    policies: {
      checkIn: "2:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Full refund up to 10 days before arrival. 50% refund within 5–10 days. No refund within 5 days.",
      houseRules: [
        "No smoking",
        "Maximum 4 guests",
        "No parties",
        "Quiet hours 9:00 PM - 7:00 AM",
        "No littering outdoors",
        "Use fireplace responsibly",
        "No pets",
        "No disturbing wildlife"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 55,
          description: "Cabin and fireplace cleanup"
        },
        {
          name: "Security Deposit",
          amount: 150,
          description: "Refundable after inspection"
        }
      ],
      safety: [
        "Fire extinguisher",
        "Smoke detector",
        "Emergency lantern",
        "First aid kit",
        "Slip-resistant outdoor steps"
      ],
      accessibility: [
        "Parking near cabin",
        "One step entrance",
        "Wide interior pathways",
        "Ground-floor bedroom",
        "Accessible-height seating"
      ]
    }
  },
  {
    propertyId: "14",
    name: "Downtown Executive Loft",
    location: "Port Harcourt, Nigeria",
    description: "This stylish executive loft blends comfort and modern design with an unbeatable downtown location. High ceilings, exposed beams, and sleek interiors make it ideal for business travelers or couples seeking a premium stay.",
    basePrice: 200,
    weekendMultiplier: 1.5,
    weeklyDiscount: 0.89,
    monthlyDiscount: 0.8,
    cleaningFee: 70,
    minNights: 2,
    maxNights: 25,
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
      "https://images.unsplash.com/photo-1527030280862-64139fba04ca?w=800",
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"
    ],
    amenities: ["WiFi", "Workspace", "Air Conditioning", "Gym Access", "Parking"],
    host: {
      name: "Chinedu Okafor",
      joined: "2020-01-08",
      superhost: false
    },
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    available: true,
    rating: 4.6,
    reviews: 51,
    policies: {
      checkIn: "1:00 PM - 10:00 PM",
      checkOut: "10:00 AM",
      cancellation: "Free cancellation up to 7 days before arrival. 50% refund within 3–7 days. No refund within 3 days.",
      houseRules: [
        "No smoking",
        "Maximum 2 guests",
        "No events",
        "Quiet hours 9:00 PM - 7:00 AM",
        "No pets",
        "Respect shared spaces",
        "Keep noise low",
        "Dispose of trash properly"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 70,
          description: "Housekeeping and sanitation"
        }
      ],
      safety: [
        "Smoke detectors",
        "Fire extinguisher",
        "First aid kit",
        "Secure access",
        "Emergency contacts provided"
      ],
      accessibility: [
        "Elevator access",
        "Step-free entrance",
        "Accessible-height desk",
        "Well-lit hallways",
        "Walk-in shower"
      ]
    }
  },
  {
    propertyId: "15",
    name: "Tokyo Riverside Apartment",
    location: "Tokyo, Japan",
    description: "Relax in this riverside apartment featuring stunning water views, minimalist Japanese design, and a serene environment perfect for unwinding. Located near scenic walking paths and local restaurants, it offers both tranquility and city convenience.",
    basePrice: 220,
    weekendMultiplier: 1.4,
    weeklyDiscount: 0.9,
    monthlyDiscount: 0.8,
    cleaningFee: 70,
    minNights: 2,
    maxNights: 35,
    images: [
      "https://images.unsplash.com/photo-1532339142463-fd0a8979791b?w=800",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800",
      "https://images.unsplash.com/photo-1505692794403-34d4982a5d87?w=800",
      "https://images.unsplash.com/photo-1505692069463-ef7f54d71d0d?w=800"
    ],
    amenities: ["WiFi", "River View", "Heating", "Air Conditioning", "Kitchen", "Washer"],
    host: {
      name: "Aiko Tanaka",
      joined: "2020-07-09",
      superhost: true
    },
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    available: true,
    rating: 4.8,
    reviews: 138,
    policies: {
      checkIn: "3:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Full refund up to 14 days before arrival. 50% refund within 7–14 days. No refund within 7 days.",
      houseRules: [
        "No smoking",
        "Maximum 4 guests",
        "No parties",
        "Quiet hours 9:00 PM - 7:00 AM",
        "Remove shoes indoors",
        "No pets allowed",
        "Respect building rules",
        "No rearranging furniture"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 70,
          description: "Covers laundry and sanitation"
        }
      ],
      safety: [
        "Smoke detectors",
        "Earthquake emergency kit",
        "Fire extinguisher",
        "Emergency contacts",
        "Secure entry"
      ],
      accessibility: [
        "Elevator access",
        "Step-free entrance",
        "Accessible switches",
        "Well-lit hallways",
        "Walk-in shower"
      ]
    }
  },
  {
    propertyId: "16",
    name: "Traditional Kyoto Machiya House",
    location: "Kyoto, Japan",
    description: "Stay inside a beautifully restored machiya home featuring tatami rooms, wooden architecture, and a peaceful inner garden. Experience the charm of old Kyoto with modern comforts at your fingertips.",
    basePrice: 280,
    weekendMultiplier: 1.5,
    weeklyDiscount: 0.87,
    monthlyDiscount: 0.77,
    cleaningFee: 120,
    minNights: 3,
    maxNights: 45,
    images: [
      "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800",
      "https://images.unsplash.com/photo-1578894381163-e72c17f89c35?w=800",
      "https://images.unsplash.com/photo-1532339142463-fd0a8979791b?w=800",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800"
    ],
    amenities: ["WiFi", "Garden", "Tatami Rooms", "Heating", "Kitchen", "Washer"],
    host: {
      name: "Haruto Sato",
      joined: "2016-04-12",
      superhost: true
    },
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    available: true,
    rating: 4.9,
    reviews: 201,
    policies: {
      checkIn: "3:00 PM - 8:00 PM",
      checkOut: "10:00 AM",
      cancellation: "Full refund up to 21 days before arrival. 50% refund within 10–21 days. No refund within 10 days.",
      houseRules: [
        "No smoking",
        "Shoes off indoors",
        "No parties",
        "Maximum 6 guests",
        "No pets",
        "Quiet hours 9:00 PM - 7:00 AM",
        "Respect traditional architecture",
        "Handle sliding doors with care"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 120,
          description: "Maintenance of tatami, wood, and garden"
        },
        {
          name: "Security Deposit",
          amount: 300,
          description: "Refundable after inspection"
        }
      ],
      safety: [
        "Smoke detectors",
        "Fire extinguisher",
        "Emergency flashlight",
        "Evacuation guide",
        "Secure locks"
      ],
      accessibility: [
        "Ground-floor sleeping area",
        "Wide sliding doors",
        "Accessible seating",
        "Low table option",
        "Well-lit pathways"
      ]
    }
  },
  {
    propertyId: "17",
    name: "Sapporo Snow Lodge",
    location: "Sapporo, Japan",
    description: "Embrace winter charm in this cozy lodge located near ski resorts and snowy forests. Featuring warm wooden interiors, a fireplace, and a fully equipped kitchen, this lodge is ideal for families and groups seeking a winter escape.",
    basePrice: 240,
    weekendMultiplier: 1.6,
    weeklyDiscount: 0.9,
    monthlyDiscount: 0.78,
    cleaningFee: 85,
    minNights: 2,
    maxNights: 20,
    images: [
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800",
      "https://images.unsplash.com/photo-1505692069463-ef7f54d71d0d?w=800",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800",
      "https://images.unsplash.com/photo-1505691723518-36a3f3a9ab6f?w=800"
    ],
    amenities: ["WiFi", "Fireplace", "Snow View", "Heating", "Kitchen", "Parking"],
    host: {
      name: "Yuki Nakamura",
      joined: "2018-01-26",
      superhost: false
    },
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 5,
    available: true,
    rating: 4.7,
    reviews: 119,
    policies: {
      checkIn: "2:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Full refund up to 14 days before arrival. 50% refund within 7–14 days. No refund within 7 days.",
      houseRules: [
        "No smoking",
        "Maximum 5 guests",
        "No parties",
        "Quiet hours 9:00 PM - 7:00 AM",
        "Fireplace must be used safely",
        "No pets",
        "Remove snow boots indoors",
        "No outdoor fires"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 85,
          description: "Includes fireplace and winter preparation"
        }
      ],
      safety: [
        "Smoke detectors",
        "CO detector",
        "Fire extinguisher",
        "Emergency kit",
        "Slip-resistant steps"
      ],
      accessibility: [
        "Ground-level entry",
        "Wide doorways",
        "Accessible-height seating",
        "Step-free kitchen access",
        "Walk-in shower"
      ]
    }
  },
  {
    propertyId: "18",
    name: "Osaka Urban Luxury Suite",
    location: "Osaka, Japan",
    description: "Located in the city center, this luxury suite offers stylish interiors, spacious living areas, and panoramic city views. Perfect for families or professionals seeking comfort and convenience.",
    basePrice: 260,
    weekendMultiplier: 1.5,
    weeklyDiscount: 0.88,
    monthlyDiscount: 0.78,
    cleaningFee: 95,
    minNights: 2,
    maxNights: 30,
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
      "https://images.unsplash.com/photo-1527030280862-64139fba04ca?w=800",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800"
    ],
    amenities: ["WiFi", "City View", "Air Conditioning", "Kitchen", "Washer", "Elevator"],
    host: {
      name: "Rina Mori",
      joined: "2019-10-19",
      superhost: false
    },
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 5,
    available: true,
    rating: 4.8,
    reviews: 143,
    policies: {
      checkIn: "3:00 PM - 11:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation up to 10 days before arrival. 50% refund within 5–10 days. No refund within 5 days.",
      houseRules: [
        "No smoking",
        "No pets",
        "No parties",
        "Maximum 5 guests",
        "Quiet hours 9:00 PM - 7:00 AM",
        "Respect neighbors",
        "Remove shoes indoors",
        "No commercial filming"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 95,
          description: "General cleaning and linens"
        }
      ],
      safety: [
        "Smoke detectors",
        "Fire extinguisher",
        "Earthquake readiness kit",
        "Secure building",
        "Emergency contacts"
      ],
      accessibility: [
        "Elevator access",
        "Step-free entrance",
        "Accessible bathroom",
        "Wide hallways",
        "Lever door handles"
      ]
    }
  },
  {
    propertyId: "19",
    name: "New York Penthouse Skyview",
    location: "New York, NY",
    description: "Live above Manhattan in this luxurious penthouse featuring panoramic skyline views, elegant interiors, and premium amenities. Floor-to-ceiling windows, a private balcony, and high-end furnishings make this the perfect upscale stay.",
    basePrice: 420,
    weekendMultiplier: 1.7,
    weeklyDiscount: 0.85,
    monthlyDiscount: 0.75,
    cleaningFee: 160,
    minNights: 3,
    maxNights: 30,
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
      "https://images.unsplash.com/photo-1527030280862-64139fba04ca?w=800",
      "https://images.unsplash.com/photo-1505692794403-34d4982a5d87?w=800",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800"
    ],
    amenities: ["WiFi", "Private Balcony", "City View", "Gym", "Air Conditioning", "Elevator"],
    host: {
      name: "Thomas Miller",
      joined: "2017-03-18",
      superhost: true
    },
    bedrooms: 3,
    bathrooms: 3,
    maxGuests: 6,
    available: true,
    rating: 4.9,
    reviews: 211,
    policies: {
      checkIn: "3:00 PM - 10:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Full refund up to 21 days before arrival. 50% refund up to 7 days. No refund within 7 days.",
      houseRules: [
        "No smoking",
        "Maximum 6 guests",
        "No loud gatherings",
        "No pets",
        "Quiet hours 9:00 PM - 7:00 AM",
        "Do not lean over balcony rail",
        "No commercial photography",
        "Respect neighbors"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 160,
          description: "Includes balcony and linens"
        },
        {
          name: "Security Deposit",
          amount: 400,
          description: "Refundable after checkout"
        }
      ],
      safety: [
        "Smoke detectors",
        "CO detector",
        "Fire extinguisher",
        "24/7 building security",
        "Emergency exit plan"
      ],
      accessibility: [
        "Elevator access",
        "Wide hallways",
        "Step-free entrance",
        "Walk-in shower",
        "Accessible kitchen counters"
      ]
    }
  },
  {
    propertyId: "20",
    name: "Los Angeles Modern Pool Villa",
    location: "Los Angeles, USA",
    description: "This stylish LA villa features a private outdoor pool, open-floor living, and modern décor. Perfect for families, creatives, or vacationers seeking comfort and West Coast sunshine.",
    basePrice: 380,
    weekendMultiplier: 1.6,
    weeklyDiscount: 0.87,
    monthlyDiscount: 0.75,
    cleaningFee: 140,
    minNights: 3,
    maxNights: 40,
    images: [
      "https://images.unsplash.com/photo-1505692069463-ef7f54d71d0d?w=800",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800",
      "https://images.unsplash.com/photo-1505691723518-36a3f3a9ab6f?w=800"
    ],
    amenities: ["WiFi", "Private Pool", "Air Conditioning", "Fireplace", "Parking", "Washer"],
    host: {
      name: "Jessica Moore",
      joined: "2019-06-04",
      superhost: true
    },
    bedrooms: 4,
    bathrooms: 3,
    maxGuests: 8,
    available: true,
    rating: 4.8,
    reviews: 190,
    policies: {
      checkIn: "3:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Full refund up to 14 days before arrival. 50% refund within 7–14 days. No refund within 7 days.",
      houseRules: [
        "No smoking",
        "Maximum 8 guests",
        "No parties",
        "Quiet hours 10:00 PM - 7:00 AM",
        "Children must be supervised near pool",
        "No pets",
        "No loud outdoor music",
        "No glass near pool"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 140,
          description: "Pool and villa maintenance"
        },
        {
          name: "Security Deposit",
          amount: 400,
          description: "Refundable"
        }
      ],
      safety: [
        "Smoke detectors",
        "CO detector",
        "Life-saving equipment near pool",
        "Fire extinguisher",
        "24/7 security patrol"
      ],
      accessibility: [
        "Ground-level living",
        "Wide doors",
        "Step-free access to pool area",
        "Accessible-height seating",
        "Walk-in showers"
      ]
    }
  },
  {
    propertyId: "21",
    name: "Cozy Chicago Lakeshore Apartment",
    location: "Chicago, USA",
    description: "A modern lakeside apartment offering scenic water views, a cozy interior, and quick access to Chicago’s top attractions. Perfect for couples and business travelers.",
    basePrice: 160,
    weekendMultiplier: 1.4,
    weeklyDiscount: 0.92,
    monthlyDiscount: 0.85,
    cleaningFee: 55,
    minNights: 1,
    maxNights: 25,
    images: [
      "https://images.unsplash.com/photo-1527030280862-64139fba04ca?w=800",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800"
    ],
    amenities: ["WiFi", "Lake View", "Air Conditioning", "Kitchen", "Parking"],
    host: {
      name: "Daniel Carter",
      joined: "2021-03-17",
      superhost: false
    },
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    available: true,
    rating: 4.6,
    reviews: 74,
    policies: {
      checkIn: "1:00 PM - 10:00 PM",
      checkOut: "10:00 AM",
      cancellation: "Free cancellation up to 5 days before arrival. No refund within 5 days.",
      houseRules: [
        "No smoking",
        "No parties",
        "Maximum 2 guests",
        "No pets allowed",
        "Quiet hours 9:00 PM - 7:00 AM",
        "Respect neighbors",
        "Do not rearrange furniture",
        "Keep noise minimal"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 55,
          description: "General housekeeping"
        }
      ],
      safety: [
        "Smoke detectors",
        "Fire extinguisher",
        "Secure building",
        "Emergency contacts",
        "Lockbox entry"
      ],
      accessibility: [
        "Step-free building entrance",
        "Elevator access",
        "Wide doors",
        "Accessible bathroom",
        "Lever door handles"
      ]
    }
  },
  {
    propertyId: "22",
    name: "Paris Luxury Haussmann Apartment",
    location: "Paris, France",
    description: "Experience the elegance of a classic Haussmann-style apartment featuring high ceilings, vintage parquet floors, and refined décor. Located in one of Paris’s most prestigious neighborhoods, this apartment blends historic charm with modern luxury.",
    basePrice: 350,
    weekendMultiplier: 1.6,
    weeklyDiscount: 0.88,
    monthlyDiscount: 0.76,
    cleaningFee: 110,
    minNights: 3,
    maxNights: 45,
    images: [
      "https://images.unsplash.com/photo-1505692794403-34d4982a5d87?w=800",
      "https://images.unsplash.com/photo-1527030280862-64139fba04ca?w=800",
      "https://images.unsplash.com/photo-1532339142463-fd0a8979791b?w=800",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800"
    ],
    amenities: ["WiFi", "Balcony", "Elevator", "Heating", "Air Conditioning", "Kitchen"],
    host: {
      name: "Marie Dubois",
      joined: "2015-11-04",
      superhost: true
    },
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    available: true,
    rating: 4.9,
    reviews: 233,
    policies: {
      checkIn: "3:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Full refund up to 21 days before check-in. 50% refund up to 7 days. No refund within 7 days.",
      houseRules: [
        "No smoking",
        "Maximum 6 guests",
        "No parties",
        "Quiet hours 10:00 PM - 8:00 AM",
        "No pets allowed",
        "Respect antique furnishings",
        "No commercial filming",
        "No loud music"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 110,
          description: "Includes antique maintenance and linens"
        },
        {
          name: "Security Deposit",
          amount: 350,
          description: "Refundable"
        }
      ],
      safety: [
        "Smoke detectors",
        "Fire extinguisher",
        "Carbon monoxide detector",
        "Secure lock system",
        "Emergency guide"
      ],
      accessibility: [
        "Elevator access",
        "Wide doorways",
        "Step-free entrance",
        "Accessible-height dining table",
        "Walk-in shower"
      ]
    }
  },
  {
    propertyId: "23",
    name: "Provence Countryside Cottage",
    location: "Provence, France",
    description: "A charming stone cottage surrounded by lavender fields and rolling hills. Perfect for guests seeking peace, nature, and rustic French countryside living. Inside, enjoy cozy décor, wooden beams, and a sunny terrace.",
    basePrice: 200,
    weekendMultiplier: 1.4,
    weeklyDiscount: 0.9,
    monthlyDiscount: 0.8,
    cleaningFee: 60,
    minNights: 2,
    maxNights: 30,
    images: [
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800",
      "https://images.unsplash.com/photo-1505691723518-36a3f3a9ab6f?w=800",
      "https://images.unsplash.com/photo-1505692069463-ef7f54d71d0d?w=800"
    ],
    amenities: ["WiFi", "Garden", "Fireplace", "Outdoor Seating", "Parking"],
    host: {
      name: "Sophie Laurent",
      joined: "2017-05-22",
      superhost: false
    },
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    available: true,
    rating: 4.7,
    reviews: 118,
    policies: {
      checkIn: "2:00 PM - 8:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation up to 10 days before arrival. 50% refund within 5–10 days. No refund within 5 days.",
      houseRules: [
        "No smoking",
        "Maximum 4 guests",
        "No parties",
        "Quiet hours 9:00 PM - 7:00 AM",
        "No pets",
        "Do not disturb nearby farms",
        "Maintain garden cleanliness",
        "No moving outdoor furniture"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 60,
          description: "General cleaning and garden upkeep"
        }
      ],
      safety: [
        "Smoke detectors",
        "Fire extinguisher",
        "Emergency flashlight",
        "Slip-resistant steps",
        "First aid kit"
      ],
      accessibility: [
        "Ground-level layout",
        "Wide doorways",
        "Accessible seating",
        "Step-free entrance",
        "Walk-in shower"
      ]
    }
  },
  {
    propertyId: "24",
    name: "French Riviera Seaside Villa",
    location: "Nice, France",
    description: "Enjoy panoramic Mediterranean views from this luxurious seaside villa featuring a private pool, contemporary interiors, and large outdoor terraces perfect for relaxation and dining.",
    basePrice: 500,
    weekendMultiplier: 1.7,
    weeklyDiscount: 0.85,
    monthlyDiscount: 0.75,
    cleaningFee: 180,
    minNights: 4,
    maxNights: 40,
    images: [
      "https://images.unsplash.com/photo-1505692794403-34d4982a5d87?w=800",
      "https://images.unsplash.com/photo-1532339142463-fd0a8979791b?w=800",
      "https://images.unsplash.com/photo-1505692069463-ef7f54d71d0d?w=800",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800"
    ],
    amenities: ["WiFi", "Private Pool", "Sea View", "Air Conditioning", "Parking", "BBQ"],
    host: {
      name: "Jean Moreau",
      joined: "2016-06-17",
      superhost: true
    },
    bedrooms: 4,
    bathrooms: 4,
    maxGuests: 8,
    available: true,
    rating: 5.0,
    reviews: 167,
    policies: {
      checkIn: "3:00 PM - 8:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Full refund up to 21 days before check-in. 50% refund within 10–21 days. No refund within 10 days.",
      houseRules: [
        "No smoking",
        "Maximum 8 guests",
        "No parties",
        "No pets",
        "Quiet hours 9:00 PM - 7:00 AM",
        "Children must be supervised near pool",
        "Respect neighbors",
        "No loud outdoor music"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 180,
          description: "Pool, outdoor, and villa maintenance"
        },
        {
          name: "Security Deposit",
          amount: 500,
          description: "Refundable"
        }
      ],
      safety: [
        "Smoke detectors",
        "CO detector",
        "Life jackets (for sea access)",
        "Fire extinguisher",
        "Emergency contact list"
      ],
      accessibility: [
        "Ground-level rooms",
        "Wide sliding glass doors",
        "Step-free patio access",
        "Accessible-height pool steps",
        "Walk-in showers"
      ]
    }
  },
  {
    propertyId: "25",
    name: "Bordeaux Vineyard Estate House",
    location: "Bordeaux, France",
    description: "Stay among the vines in this elegant countryside estate home offering vineyard views, rustic-chic interiors, and a peaceful escape. Ideal for wine enthusiasts and families seeking tranquility.",
    basePrice: 300,
    weekendMultiplier: 1.5,
    weeklyDiscount: 0.9,
    monthlyDiscount: 0.8,
    cleaningFee: 100,
    minNights: 3,
    maxNights: 35,
    images: [
      "https://images.unsplash.com/photo-1505691723518-36a3f3a9ab6f?w=800",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800",
      "https://images.unsplash.com/photo-1505692069463-ef7f54d71d0d?w=800"
    ],
    amenities: ["WiFi", "Vineyard View", "Fireplace", "Garden", "Kitchen", "Parking"],
    host: {
      name: "Claire Martin",
      joined: "2018-02-11",
      superhost: true
    },
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    available: true,
    rating: 4.8,
    reviews: 134,
    policies: {
      checkIn: "2:00 PM - 8:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation up to 14 days before arrival. 50% refund within 7–14 days. No refund within 7 days.",
      houseRules: [
        "No smoking",
        "Maximum 6 guests",
        "No parties or events",
        "Quiet hours 9:00 PM - 7:00 AM",
        "No pets allowed",
        "Respect vineyard grounds",
        "No entering restricted wine production areas",
        "No drones without approval"
      ],
      additionalFees: [
        {
          name: "Cleaning Fee",
          amount: 100,
          description: "Includes garden upkeep and linens"
        },
        {
          name: "Security Deposit",
          amount: 300,
          description: "Refundable"
        }
      ],
      safety: [
        "Smoke detectors",
        "Fire extinguisher",
        "CO detector",
        "First aid kit",
        "Emergency contacts provided"
      ],
      accessibility: [
        "Ground-floor master bedroom",
        "Step-free entrance",
        "Wide doorways",
        "Accessible-height seating",
        "Walk-in shower"
      ]
    }
  }

];

async function seedProperties() {
  console.log('🌱 Starting property seeding...');
  
  let successCount = 0;
  let errorCount = 0;
  
  for (const property of properties) {
    try {
      await dynamoDb.put({
        TableName: 'property-hub-properties',
        Item: property
      }).promise();
      console.log(`✅ Added property: ${property.name}`);
      successCount++;
    } catch (error) {
      console.error(`❌ Failed to add property ${property.name}:`, error.message);
      errorCount++;
    }
  }
  
  console.log(`🎉 Property seeding completed! ${successCount} successful, ${errorCount} failed`);
}

// Run the seed function
seedProperties().catch(console.error);