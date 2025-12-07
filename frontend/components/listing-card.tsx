// components/listing-card.tsx
"use client";

import { Bath, Heart, Home, MapPin, Star, Users } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

interface ListingCardProps {
  id: string;
  title: string;
  location: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  isFavorite?: boolean;
  bedrooms?: number;
  bathrooms?: number;
  maxGuests?: number;
}

export default function ListingCard({
  id,
  title,
  location,
  image,
  price,
  rating,
  reviews,
  bedrooms,
  bathrooms,
  maxGuests,
  isFavorite = false,
}: ListingCardProps) {
  const [liked, setLiked] = useState(isFavorite);

  return (
    <Link href={`/property/${id}`}>
      <div className="group cursor-pointer">
        <div className="relative overflow-hidden rounded-2xl mb-3 shadow-luxury hover:shadow-luxury-hover transition-all duration-300">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setLiked(!liked);
            }}
            className="absolute top-3 right-3 p-2 rounded-full glass hover:scale-110 transition-transform"
          >
            <Heart
              size={18}
              className={liked ? "fill-primary text-primary" : "text-black"}
            />
          </button>

          {/* Price Badge */}
          <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full glass text-black text-sm font-semibold">
            ${price}/night
          </div>
        </div>

        {/* Content */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition">
              {title}
            </h3>

            <div className="flex items-center gap-1">
              <Star size={14} className="fill-primary text-primary" />
              <span className="text-sm font-medium">{rating}</span>
              <span className="text-xs text-muted-foreground">({reviews})</span>
            </div>
          </div>

          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin size={14} className="text-primary" />
            <span className="line-clamp-1">{location}</span>
          </div>

          {/* Property Details - Using props directly */}
          {(bedrooms || bathrooms || maxGuests) && (
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              {maxGuests && (
                <div className="flex items-center gap-1">
                  <Users size={12} className="text-primary" />
                  <span>{maxGuests} guests</span>
                </div>
              )}
              {bedrooms && (
                <div className="flex items-center gap-1">
                  <Home size={12} className="text-primary" />
                  <span>{bedrooms} Bedrooms</span>
                </div>
              )}
              {bathrooms && (
                <div className="flex items-center gap-1">
                  <Bath size={12} className="text-primary" />
                  <span>
                    {bathrooms} Bathroom{bathrooms > 1 ? "s" : ""}
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between">
            {/* Fallback for bedrooms/bathrooms if not in the details row */}
            {!(bedrooms || bathrooms || maxGuests) &&
              (bedrooms || bathrooms) && (
                <span className="text-xs text-muted-foreground">
                  {bedrooms} bed{bedrooms && bedrooms > 1 ? "s" : ""} •{" "}
                  {bathrooms} bath{bathrooms && bathrooms > 1 ? "s" : ""}
                </span>
              )}
          </div>
        </div>
      </div>
    </Link>
  );
}
