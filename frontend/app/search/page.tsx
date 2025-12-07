"use client";

import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
  MapPin,
  Map,
  Grid,
  Star,
  Filter,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ListingCard from "@/components/listing-card";
import { Property } from "@/types";
import { api } from "@/lib/api";
import Link from "next/link";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const location = searchParams.get("location");
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(location || "");
  const [sortBy, setSortBy] = useState("recommended");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 10000,
    guests: 1,
    bedrooms: 0,
    bathrooms: 0,
    propertyType: "all",
    instantBook: false,
    amenities: [] as string[],
  });
  const [priceRange, setPriceRange] = useState([0, 10000]);

  // Sort options for the select
  const sortOptions = [
    { value: "recommended", label: "Recommended" },
    { value: "price_low", label: "Price: Low to High" },
    { value: "price_high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
    { value: "popular", label: "Most Popular" },
  ];

  // Fetch properties
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        const data = await api.getProperties();
        setProperties(data);

        // Set initial price range based on actual data
        if (data.length > 0) {
          const prices = data.map((p) => p.basePrice);
          const min = Math.min(...prices);
          const max = Math.max(...prices);
          setPriceRange([min, max]);
          setFilters((prev) => ({ ...prev, maxPrice: max }));
        }

        // If there's a location in URL, filter properties
        if (location) {
          setSearchQuery(location);
        }
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [location]);

  // Apply filters and sorting
  const filteredProperties = useMemo(() => {
    let filtered = [...properties];

    // Apply search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (property) =>
          property.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply price filter
    filtered = filtered.filter(
      (property) =>
        property.basePrice >= filters.minPrice &&
        property.basePrice <= filters.maxPrice
    );

    // Apply guests filter
    if (filters.guests > 0) {
      filtered = filtered.filter(
        (property) => property.maxGuests >= filters.guests
      );
    }

    // Apply bedrooms filter
    if (filters.bedrooms > 0) {
      filtered = filtered.filter(
        (property) => property.bedrooms >= filters.bedrooms
      );
    }

    // Apply bathrooms filter
    if (filters.bathrooms > 0) {
      filtered = filtered.filter(
        (property) => property.bathrooms >= filters.bathrooms
      );
    }

    // Apply property type filter
    if (filters.propertyType !== "all") {
      filtered = filtered.filter(
        (property) =>
          property.name.toLowerCase().includes(filters.propertyType) ||
          property.description?.toLowerCase().includes(filters.propertyType)
      );
    }

    // Apply sorting
    switch (sortBy) {
      case "price_low":
        filtered.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case "price_high":
        filtered.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "popular":
        filtered.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        // Recommended - maintain original order
        break;
    }

    return filtered;
  }, [properties, searchQuery, filters, sortBy]);

  // Reset all filters
  const resetFilters = () => {
    setFilters({
      minPrice: 0,
      maxPrice: priceRange[1],
      guests: 1,
      bedrooms: 0,
      bathrooms: 0,
      propertyType: "all",
      instantBook: false,
      amenities: [],
    });
    setSearchQuery(location || "");
    setSortBy("recommended");
  };

  // Update price filter
  const handlePriceChange = (min: number, max: number) => {
    setFilters({ ...filters, minPrice: min, maxPrice: max });
  };

  // Handle sort change
  const handleSortChange = (value: string) => {
    setSortBy(value);
  };

  // Find the label for current sort option
  const getCurrentSortLabel = () => {
    const option = sortOptions.find((opt) => opt.value === sortBy);
    return option?.label || "Recommended";
  };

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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Sticky Search Header with gradient */}
      <div className="sticky top-16 sm:top-20 z-30 bg-white/80 backdrop-blur-xl border-b border-pink-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 gap-4">
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search by location or property name"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-3 text-base rounded-xl border-border shadow-sm w-full bg-white/70 backdrop-blur-lg"
                />
              </div>
            </div>
            <Button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 backdrop-blur-lg border-white/30 bg-primary"
            >
              <Filter size={20} />
              <span className="hidden md:inline">Filters</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with title and filters */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {location ? `Stays in ${location}` : "Find Your Perfect Stay"}
            </h1>
            <p className="text-gray-600">
              {filteredProperties.length} properties available
            </p>
          </div>
          <div className="flex gap-3">
            <div className="hidden md:flex gap-2 bg-white/70 backdrop-blur-lg rounded-xl p-1 border border-white/30">
              <Button
                variant="outline"
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "grid"
                    ? "bg-primary text-white"
                    : "text-gray-600 hover:bg-pink-50 cursor-pointer"
                }`}
              >
                <Grid size={20} />
              </Button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "list"
                    ? "bg-primary text-white"
                    : "text-gray-600 hover:bg-pink-50 cursor-pointer"
                }`}
              >
                <Map size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Filters Panel - Updated Design */}
        {showFilters && (
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-sm border border-white/30 p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Filters
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Price Range
                </label>
                <div className="space-y-3">
                  <input
                    type="range"
                    min={priceRange[0]}
                    max={priceRange[1]}
                    step={100}
                    value={filters.maxPrice}
                    onChange={(e) =>
                      handlePriceChange(
                        filters.minPrice,
                        parseInt(e.target.value)
                      )
                    }
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-linear-to-r [&::-webkit-slider-thumb]:from-primary [&::-webkit-slider-thumb]:to-primary"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">${filters.minPrice}</span>
                    <span className="font-semibold  bg-clip-text ">
                      Up to ${filters.maxPrice}
                    </span>
                  </div>
                </div>
              </div>

              {/* Property Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Property Type
                </label>
                <div className="space-y-2">
                  {["All", "Villa", "Apartment", "House", "Cabin"].map(
                    (type) => (
                      <label
                        key={type}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="propertyType"
                          value={type.toLowerCase()}
                          checked={filters.propertyType === type.toLowerCase()}
                          onChange={(e) =>
                            setFilters({
                              ...filters,
                              propertyType: e.target.value,
                            })
                          }
                          className="w-4 h-4"
                        />
                        <span className="text-gray-700">{type}</span>
                      </label>
                    )
                  )}
                </div>
              </div>

              {/* Bedrooms & Bathrooms */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Rooms
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm text-gray-600 mb-2">Bedrooms</h4>
                    <div className="flex flex-wrap gap-2">
                      {[0, 1, 2, 3, 4].map((num) => (
                        <button
                          key={num}
                          onClick={() =>
                            setFilters({ ...filters, bedrooms: num })
                          }
                          className={`px-3 py-1 rounded-lg text-sm transition-all ${
                            filters.bedrooms === num
                              ? "bg-primary text-white"
                              : "bg-white/70 border border-white/30 text-gray-700 hover:bg-pink-50 cursor-pointer"
                          }`}
                        >
                          {num === 0 ? "Any" : num === 4 ? "4+" : num}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm text-gray-600 mb-2">Bathrooms</h4>
                    <div className="flex flex-wrap gap-2">
                      {[0, 1, 2, 3].map((num) => (
                        <button
                          key={num}
                          onClick={() =>
                            setFilters({ ...filters, bathrooms: num })
                          }
                          className={`px-3 py-1 rounded-lg text-sm transition-all ${
                            filters.bathrooms === num
                              ? "bg-primary text-white"
                              : "bg-white/70 border border-white/30 text-gray-700 hover:bg-pink-50 cursor-pointer"
                          }`}
                        >
                          {num === 0 ? "Any" : num === 3 ? "3+" : num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-6 pt-6 border-t border-pink-100 ">
              <Button
                onClick={resetFilters}
                variant="outline"
                className="rounded-lg cursor-pointer"
              >
                Clear All
              </Button>
              <Button
                onClick={() => setShowFilters(false)}
                className="rounded-lg bg-primary cursor-pointer"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        )}

        {/* Sort Bar with Shadcn Select */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <span className="text-gray-600">Sort by:</span>
            <Select value={sortBy} onValueChange={handleSortChange}>
              <SelectTrigger className="w-[200px] bg-white/70 backdrop-blur-lg border-white/30 rounded-xl focus:ring-2 focus:ring-ring focus:ring-offset-2">
                <SelectValue placeholder="Select sort option" />
              </SelectTrigger>
              <SelectContent className="bg-white/95 backdrop-blur-lg border-white/30">
                {sortOptions.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    className="focus:bg-pink-50 focus:text-primary transition-colors cursor-pointer"
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Optional: Show current sort status */}
          <div className="hidden md:block text-sm text-gray-500">
            Currently sorted by:{" "}
            <span className="font-medium text-primary">
              {getCurrentSortLabel()}
            </span>
          </div>
        </div>

        {/* Properties Grid - Updated with View Mode Logic */}
        {filteredProperties.length > 0 ? (
          viewMode === "grid" ? (
            // GRID VIEW - 3 columns
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.map((property) => (
                <div key={property.propertyId} className="h-full">
                  <ListingCard
                    id={property.propertyId}
                    title={property.name}
                    location={property.location}
                    image={property.images?.[0] || "/placeholder.svg"}
                    price={property.basePrice}
                    rating={property.rating}
                    reviews={property.reviews}
                    bedrooms={property.bedrooms}
                    bathrooms={property.bathrooms}
                    maxGuests={property.maxGuests}
                  />
                </div>
              ))}
            </div>
          ) : (
            // LIST VIEW - Single column with horizontal cards
            <div className="space-y-6">
              {filteredProperties.map((property) => (
                <Link
                  key={property.propertyId}
                  href={`/property/${property.propertyId}`} // This makes it clickable and navigates
                  className="block"
                >
                  <div className="flex flex-col sm:flex-row bg-white rounded-2xl shadow-sm border border-white/30 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 group">
                    {/* Property Image - FIXED LAYOUT */}
                    <div className="sm:w-64 md:w-72 lg:w-80 shrink-0 relative overflow-hidden min-h-[200px] sm:min-h-0">
                      <div className="absolute inset-0">
                        <img
                          src={property.images?.[0] || "/placeholder.svg"}
                          alt={property.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {/* Favorite button */}
                        <button
                          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                        >
                          <Heart
                            size={18}
                            className="text-gray-600 hover:text-rose-500"
                          />
                        </button>
                        {/* Property type badge */}
                        <div className="absolute bottom-3 left-3">
                          <span className="bg-linear-to-r from-primary to-accent text-white font-semibold text-xs px-3 py-1.5 rounded-full">
                            {property.name.split(" ")[0]}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Property Details */}
                    <div className="p-6 flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary transition-colors truncate">
                            {property.name}
                          </h3>
                          <div className="flex items-center gap-1 text-gray-600 mt-1">
                            <MapPin size={16} />
                            <span className="text-sm truncate">
                              {property.location}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 bg-primary/10 px-3 py-1.5 rounded-lg ml-4 shrink-0">
                          <Star
                            size={14}
                            className="text-primary"
                            fill="currentColor"
                          />
                          <span className="text-sm font-semibold text-primary">
                            {property.rating}
                          </span>
                          <span className="text-xs text-gray-500">
                            ({property.reviews})
                          </span>
                        </div>
                      </div>

                      {property.description && (
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {property.description}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                        <span className="flex items-center gap-1">
                          <span className="font-medium">
                            {property.bedrooms}
                          </span>{" "}
                          bedrooms
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="font-medium">
                            {property.bathrooms}
                          </span>{" "}
                          bathrooms
                        </span>
                        <span className="flex items-center gap-1">
                          Up to{" "}
                          <span className="font-medium">
                            {property.maxGuests}
                          </span>{" "}
                          guests
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-bold text-primary">
                              ${property.basePrice}
                            </span>
                            <span className="text-gray-600 text-sm">
                              / night
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            Free cancellation • Instant booking
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )
        ) : (
          <div className="text-center py-16 bg-white/70 backdrop-blur-lg rounded-2xl shadow-sm border border-white/30">
            <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2 bg-primary bg-clip-text text-transparent">
              No properties found
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              We couldn't find any properties matching your search criteria. Try
              adjusting your filters.
            </p>
            <Button
              onClick={resetFilters}
              variant="outline"
              className="rounded-full border-pink-200 hover:bg-pink-50"
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
