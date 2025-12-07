// lib/api.ts
import { Property, BookingRequest, BookingResponse, ApiError } from '../types';

const API_BASE_URL = 'https://211blki80i.execute-api.us-east-1.amazonaws.com/dev';

export const api = {
  // Get all properties
  getProperties: async (): Promise<Property[]> => {
    const response = await fetch(`${API_BASE_URL}/properties`);
    if (!response.ok) {
      throw new Error('Failed to fetch properties');
    }
    return await response.json();
  },

  // Get single property
  getProperty: async (propertyId: string): Promise<Property> => {
    const response = await fetch(`${API_BASE_URL}/properties/${propertyId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch property');
    }
    return await response.json();
  },

  // Create a booking
  createBooking: async (bookingData: BookingRequest): Promise<BookingResponse> => {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData),
    });
    
    if (!response.ok) {
      const errorData: ApiError = await response.json();
      throw new Error(errorData.error || 'Booking failed');
    }
    
    return await response.json();
  },

  // Get availability
  getAvailability: async (propertyId: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/properties/${propertyId}/availability`);
    if (!response.ok) {
      throw new Error('Failed to fetch availability');
    }
    return await response.json();
  },

  // Health check
  checkHealth: async (): Promise<{ message: string; timestamp: string }> => {
    const response = await fetch(`${API_BASE_URL}/hello`);
    if (!response.ok) {
      throw new Error('API health check failed');
    }
    return await response.json();
  }
};