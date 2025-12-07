"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Heart, MapPin, Star, Users, Home, Bath } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import Navbar from "@/components/navbar";
import ListingCard from "@/components/listing-card";
import PoliciesTab from "@/components/policies-tab";
import { Property } from "@/types";
import { api } from "@/lib/api";
// @ts-ignore
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
// @ts-ignore
import L from 'leaflet';
import Footer from "@/components/footer";

// Fix for default markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Location coordinates for your properties
const locationCoordinates: Record<string, [number, number]> = {
  "New York, NY": [40.7128, -74.0060],
  "Paris, France": [48.8566, 2.3522],
  "Tokyo, Japan": [35.6762, 139.6503],
  "Beijing, China": [39.9042, 116.4074],
  "Lagos, Nigeria": [6.5244, 3.3792]
};

// Location Map Component
interface LocationMapProps {
  property: Property;
}

function LocationMap({ property }: LocationMapProps) {
  const coordinates = locationCoordinates[property.location] || [40.7128, -74.0060];

  return (
    <div className="rounded-xl overflow-hidden h-80 shadow-luxury">
      <MapContainer
      // @ts-ignore
        center={coordinates}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          // @ts-ignore
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={coordinates}>
          <Popup>
            <div className="text-center">
              <strong>{property.name}</strong>
              <br />
              {property.location}
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default function PropertyPage() {
  const params = useParams();
  const propertyId = params.id as string;
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [similarProperties, setSimilarProperties] = useState<Property[]>([]);

  const tabs = ["overview", "amenities", "policies", "reviews"];

  // Fetch property details
  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        const data = await api.getProperty(propertyId);
        setProperty(data);

        // Fetch similar properties (same location)
        const allProperties = await api.getProperties();
        const similar = allProperties
          .filter((p) => p.propertyId !== propertyId)
          .slice(0, 3);
        setSimilarProperties(similar);
      } catch (err) {
        setError("Failed to load property details");
        console.error("Error fetching property:", err);
      } finally {
        setLoading(false);
      }
    };

    if (propertyId) {
      fetchProperty();
    }
  }, [propertyId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">
            Loading property details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error || "Property not found"}</p>
          <Link href="/">
            <Button className="bg-primary text-white">Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Image Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl overflow-hidden shadow-luxury-lg mb-4">
          <img
            src={property.images[selectedImage] || "/placeholder.svg"}
            alt={property.name}
            className="w-full h-96 md:h-[500px] object-cover"
          />
        </div>

        <div className="grid grid-cols-4 gap-3">
          {property.images.map((img: string, idx: number) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(idx)}
              className={`rounded-lg overflow-hidden border-2 transition ${
                selectedImage === idx ? "border-primary" : "border-transparent"
              }`}
            >
              <img
                src={img || "/placeholder.svg"}
                alt={`Gallery ${idx}`}
                className="w-full h-24 object-cover"
              />
            </button>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">
                  {property.name}
                </h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin size={16} className="text-primary" />
                    <span>{property.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={16} className="fill-primary text-primary" />
                    <span>
                      {property.rating} ({property.reviews} reviews)
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setLiked(!liked)}
                className="p-3 rounded-full glass hover:scale-110 transition-transform"
              >
                <Heart
                  size={24}
                  className={
                    liked ? "fill-primary text-primary" : "text-foreground"
                  }
                />
              </button>
            </div>

            {/* Property Details */}
            <div className="flex gap-6 text-sm">
              <div className="flex items-center gap-1">
                <Users size={16} className="text-primary" />
                <span>{property.maxGuests} Guests</span>
              </div>
              <div className="flex items-center gap-1">
                <Home size={16} className="text-primary" />
                <span>{property.bedrooms} Bedrooms </span>
              </div>
              <div className="flex items-center gap-1">
                <Bath size={16} className="text-primary" />
                <span>{property.bathrooms} Bathrooms</span>
              </div>
            </div>

            {/* Tabs Navigation */}
            <div className="border-b border-border">
              <div className="flex gap-8">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-3 font-semibold transition border-b-2 capitalize ${
                      activeTab === tab
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">About this place</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {property.description}
                  </p>
                </div>
              </div>
            )}

            {/* Amenities Tab */}
            {activeTab === "amenities" && (
              <div>
                <h3 className="text-xl font-bold mb-6">All Amenities</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.amenities.map((amenity: string) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-sm">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Policies Tab */}
            {activeTab === "policies" && <PoliciesTab property={property} />}

            {/* Reviews Tab */}
            {activeTab === "reviews" && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold mb-4">Guest Reviews</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="glass rounded-xl p-6 shadow-luxury">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-semibold">Guest {i}</p>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(5)].map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                size={14}
                                className="fill-primary text-primary"
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          2 weeks ago
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Amazing stay! The property was exactly as described and
                        the location was perfect. The host was very responsive
                        and everything was clean and well-maintained.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Host Card */}
            <div className="glass rounded-xl p-6 shadow-luxury">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">
                      {property.host.name
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">
                      {property.host.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {property.host.superhost ? "Superhost" : "Host"} • Joined{" "}
                      {new Date(property.host.joined).getFullYear()}
                    </p>
                    <div className="flex items-center gap-1 mt-2">
                      <Star size={14} className="fill-primary text-primary" />
                      <span className="text-sm font-medium">
                        {property.rating}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ({property.reviews} reviews)
                      </span>
                    </div>
                  </div>
                </div>
                <Button className="rounded-full bg-primary hover:bg-primary/90 text-white">
                  Contact Host
                </Button>
              </div>
            </div>

            {/* Location Map Section */}
            <div>
              <h3 className="text-xl font-bold mb-4">Location</h3>
              <LocationMap property={property} />
              <div className="text-center mt-2">
                <a 
                  href={`https://maps.google.com/?q=${encodeURIComponent(property.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                >
                  <MapPin size={14} />
                  Open in Google Maps for directions
                </a>
              </div>
              <p className="text-sm text-muted-foreground mt-2 text-center">
                {property.location}
              </p>
            </div>
          </div>

          {/* Sidebar - Booking Widget */}
          <div className="lg:col-span-1">
            <div className="glass rounded-2xl p-6 shadow-luxury-lg sticky top-24 space-y-6">
              <div className="flex justify-between items-baseline">
                <div>
                  <div className="text-3xl font-bold text-primary">
                    ${property.basePrice}
                  </div>
                  <p className="text-sm text-muted-foreground">per night</p>
                </div>
                <div className="flex items-center gap-1">
                  <Star size={14} className="fill-primary text-primary" />
                  <span className="text-sm font-medium">{property.rating}</span>
                  <span className="text-xs text-muted-foreground">
                    ({property.reviews})
                  </span>
                </div>
              </div>

              {/* Booking form */}
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                    CHECK IN
                  </label>
                  <Input
                    type="date"
                    className="w-full rounded-lg border-border"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                    CHECK OUT
                  </label>
                  <Input
                    type="date"
                    className="w-full rounded-lg border-border"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                    GUESTS
                  </label>
                  <select className="w-full p-2 rounded-lg border border-border bg-background">
                    {Array.from(
                      { length: property.maxGuests },
                      (_, i) => i + 1
                    ).map((num) => (
                      <option key={num} value={num}>
                        {num} Guest{num > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <Link href="/booking">
                <Button className="w-full rounded-full bg-linear-to-r from-primary to-accent hover:opacity-90 text-white h-12 font-semibold shadow-luxury">
                  Reserve
                </Button>
              </Link>

              <div className="text-center text-xs text-muted-foreground">
                You won't be charged yet
              </div>
            </div>
          </div>
        </div>

        {/* Similar Listings */}
        {similarProperties.length > 0 && (
          <section className="py-16 border-t border-border">
            <h2 className="text-3xl font-bold mb-8">
              Similar Homes You May Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {similarProperties.map((similarProperty) => (
                <ListingCard
                  key={similarProperty.propertyId}
                  id={similarProperty.propertyId}
                  title={similarProperty.name}
                  location={similarProperty.location}
                  image={similarProperty.images[0]}
                  price={similarProperty.basePrice}
                  rating={similarProperty.rating}
                  reviews={similarProperty.reviews}
                  bedrooms={similarProperty.bedrooms}
                  bathrooms={similarProperty.bathrooms}
                />
              ))}
            </div>
          </section>
        )}
      </div>
      <Footer />
    </div>
  );
}