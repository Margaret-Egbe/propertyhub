"use client";

import { useState } from "react";
import { Property, BookingRequest } from "../types";

interface PropertyCardProps {
  property: Property;
}

interface BookingFormData {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const [showBookingForm, setShowBookingForm] = useState<boolean>(false);
  const [bookingData, setBookingData] = useState<BookingFormData>({
    guestName: "",
    guestEmail: "",
    guestPhone: "",
    checkIn: "",
    checkOut: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  // Check availability function
  const checkAvailability = async (propertyId: string, checkIn: string, checkOut: string) => {
    try {
      const response = await fetch(`/api/properties/${propertyId}/availability`);
      const data = await response.json();
      
      if (response.ok) {
        const hasConflict = data.bookedDates.some((booked: any) => {
          const bookedCheckIn = new Date(booked.checkIn);
          const bookedCheckOut = new Date(booked.checkOut);
          const requestedCheckIn = new Date(checkIn);
          const requestedCheckOut = new Date(checkOut);
          
          return requestedCheckIn < bookedCheckOut && requestedCheckOut > bookedCheckIn;
        });
        
        return !hasConflict;
      }
      return true; // If we can't check, assume available
    } catch (error) {
      console.error('Error checking availability:', error);
      return true;
    }
  };

  // Single handleBooking function with availability check
  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // Check availability first
      const isAvailable = await checkAvailability(
        property.propertyId, 
        bookingData.checkIn, 
        bookingData.checkOut
      );

      if (!isAvailable) {
        setMessage("❌ These dates are no longer available. Please select different dates.");
        setLoading(false);
        return;
      }

      // Continue with booking if available
      const bookingPayload: BookingRequest = {
        propertyId: property.propertyId,
        guestName: bookingData.guestName,
        guestEmail: bookingData.guestEmail,
        guestPhone: bookingData.guestPhone,
        dates: {
          checkIn: bookingData.checkIn,
          checkOut: bookingData.checkOut,
        },
      };

      const result = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingPayload),
      });

      const data = await result.json();

      if (result.ok) {
        setMessage("🎉 Booking confirmed! Check your email for details.");
        setShowBookingForm(false);
        setBookingData({
          guestName: "",
          guestEmail: "",
          guestPhone: "",
          checkIn: "",
          checkOut: "",
        });
      } else {
        setMessage(`Error: ${data.error || "Booking failed"}`);
      }
    } catch (error) {
      setMessage("Error: Failed to create booking");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img
        src={property.image}
        alt={property.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          {property.name}
        </h3>

        <p className="text-gray-600 mb-2">{property.location}</p>

        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-green-600">
            ${property.price}/night
          </span>
          <span
            className={`text-sm px-2 py-1 rounded ${
              property.available
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {property.available ? "Available" : "Booked"}
          </span>
        </div>

        <p className="text-gray-700 mb-4">{property.description}</p>

        <div className="mb-4">
          <h4 className="font-medium text-gray-800 mb-2">Amenities:</h4>
          <div className="flex flex-wrap gap-2">
            {property.amenities.map((amenity, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={() => setShowBookingForm(true)}
          disabled={!property.available}
          className={`w-full font-semibold py-3 px-4 rounded-lg transition-colors ${
            property.available
              ? "bg-blue-600 hover:bg-blue-700 text-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {property.available ? "Now" : "Not Available"}
        </button>

        {/* Booking Modal */}
        {showBookingForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
              <h3 className="text-xl font-semibold mb-4">
                Book {property.name}
              </h3>

              <form onSubmit={handleBooking} className="space-y-4">
                <input
                  type="text"
                  name="guestName"
                  placeholder="Full Name"
                  value={bookingData.guestName}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  required
                />

                <input
                  type="email"
                  name="guestEmail"
                  placeholder="Email Address"
                  value={bookingData.guestEmail}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  required
                />

                <input
                  type="tel"
                  name="guestPhone"
                  placeholder="Phone Number"
                  value={bookingData.guestPhone}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="date"
                    name="checkIn"
                    placeholder="Check-in"
                    value={bookingData.checkIn}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  />

                  <input
                    type="date"
                    name="checkOut"
                    placeholder="Check-out"
                    value={bookingData.checkOut}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  />
                </div>

                {message && (
                  <p
                    className={`text-sm ${
                      message.includes("Error")
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {message}
                  </p>
                )}

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowBookingForm(false)}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50"
                  >
                    {loading ? "Booking..." : "Confirm Booking"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
