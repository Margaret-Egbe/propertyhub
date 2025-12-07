import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = 'https://211blki80i.execute-api.us-east-1.amazonaws.com/dev';

export async function GET(
  request: NextRequest,
  { params }: { params: { propertyId: string } }
) {
  try {
    const propertyId = params.propertyId;
    
    const response = await fetch(`${API_BASE_URL}/properties/${propertyId}/availability`);
    
    if (!response.ok) {
      throw new Error(`Backend returned ${response.status}`);
    }
    
    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching availability:', error);
    return NextResponse.json(
      { error: 'Failed to fetch availability' },
      { status: 500 }
    );
  }
}