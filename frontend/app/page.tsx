"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { api } from "../lib/api";
import { Property } from "../types";
import Navbar from "@/components/navbar";
import { ArrowRight, Sparkles, Award, Shield, Headphones } from "lucide-react";
import Searchbar from "@/components/searchbar";
import Footer from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { exploreLocations, ExploreLocation } from "@/lib/location-utils";
import ListingCard from "@/components/listing-card";
import { Button } from "@/components/ui/button";
import TestimonialsSection from "@/components/testimonial-section";

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  

  // Fetch properties from backend
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        const data = await api.getProperties();
        setProperties(data);
      } catch (err) {
        setError("Failed to load properties");
        console.error("Error fetching properties:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">
            Loading luxury properties...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-primary text-white px-4 py-2 rounded-full"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <img
          src="/luxury-home-interior-modern-aesthetic.jpg"
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/5  to-black/5" />

        {/* Hero Content */}
        <div className="absolute inset-0 flex flex-col items-center px-4 pt-8 md:pt-16 lg:pt-20">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg px-4 py-2 rounded-full mb-4 md:mb-6 border border-white/30">
            <Sparkles size={16} className="text-pink-200" />
            <span className="text-white text-sm font-medium">
              Premium Vacation Rentals
            </span>
          </div>

          <div className="text-center mb-4 md:mb-6 max-w-3xl">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4 text-balance">
              Find Your Perfect{" "}
              <span className="bg-linear-to-r from-accent to-secondary bg-clip-text text-transparent">
                Dream Stay
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              Discover luxury homes, cozy cabins, and unique experiences around
              the world
            </p>
          </div>

          <Searchbar />
        </div>
      </section>

      {/* Featured Listing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Featured Homes
          </h2>
          <p className="text-muted-foreground max-w-4xl mx-auto text-lg leading-relaxed">
            Our curated range of luxury properties brings together the finest
            destinations, breathtaking designs, and world-class
            amenities—offering you an escape where every detail is crafted for
            comfort, inspiration, and unforgettable moments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {properties.slice(0, 6).map((property) => (
            <ListingCard
              key={property.propertyId}
              id={property.propertyId}
              title={property.name}
              location={property.location}
              image={property.images[0]}
              price={property.basePrice}
              rating={property.rating}
              reviews={property.reviews}
              bedrooms={property.bedrooms}
              bathrooms={property.bathrooms}
              maxGuests={property.maxGuests}
            />
          ))}
        </div>
        {/* Add View All Button */}
        <div className="text-center mt-12">
          <Link href="/search">
            <Button
              variant="outline"
              className="px-8 py-3 rounded-full border-2 hover:bg-primary hover:text-white transition-all"
            >
              View All Properties
            </Button>
          </Link>
        </div>
      </section>

      {/* Explore Popular Locations */}
      <section className="py-16 lg:py-24 bg-linear-to-br from-slate-50 to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore Dream Destinations
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover breathtaking locations around the world for your next
              luxury getaway
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {exploreLocations.map((location: ExploreLocation) => (
              <Link
                href={`/destination/${location.slug}`}
                key={location.id}
                className="group relative aspect-4/5 overflow-hidden rounded-2xl shadow-luxury hover:shadow-luxury-hover transition-all duration-500"
              >
                <Image
                  src={location.imageUrl}
                  alt={location.description}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="transform transition-transform duration-300 group-hover:-translate-y-1">
                    <h3 className="text-2xl font-bold mb-2">
                      {location.country}
                    </h3>
                    <p className="text-white/80 text-sm mb-3 line-clamp-2">
                      {location.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all duration-300">
                      <span>Explore now</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-4 gap-8">
          {[
            {
              icon: Sparkles,
              title: "Premium Quality",
              desc: "Every home is carefully vetted for luxury and comfort",
            },
            {
              icon: Shield,
              title: "Secure Booking",
              desc: "Your payments and personal data are always protected",
            },
            {
              icon: Award,
              title: "Best Prices",
              desc: "Competitive rates with no hidden fees guaranteed",
            },
            {
              icon: Headphones,
              title: "24/7 Customer Support",
              desc: "Our dedicated support team is always available to help—any time, any day.",
            },
          ].map((feature, i) => (
            <div key={i} className="glass-card p-5 text-center space-y-4">
              <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <TestimonialsSection />

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="glass rounded-3xl p-8 md:p-12 text-center shadow-luxury">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            Become a PropertyHub Host
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Turn your beautiful home into a thriving income stream. Join
            thousands of hosts earning top income.
          </p>
          <Button className="rounded-full bg-linear-to-r from-primary to-accent hover:opacity-90 text-white px-8 py-3 font-semibold shadow-luxury">
            Start Hosting
          </Button>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
