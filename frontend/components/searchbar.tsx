"use client";

import * as React from "react";
import { useState } from "react";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";
import { useRouter } from "next/navigation";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Users,
  Search,
  Calendar as CalendarIcon,
  Plus,
  Minus,
  ChevronDown,
} from "lucide-react";
import { Calendar } from "@/components/ui/calendar";

export default function Searchbar() {
  const router = useRouter();
  const [date, setDate] = useState<DateRange | undefined>();
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [guests, setGuests] = useState({
    adults: 2,
    children: 0,
    infants: 0,
  });

  const totalGuests = guests.adults + guests.children;

  const updateGuests = (
    type: "adults" | "children" | "infants",
    value: number
  ) => {
    setGuests((prev) => ({
      ...prev,
      [type]: Math.max(0, value),
    }));
  };

  const handleSearch = () => {
    // Create query parameters object
    const queryParams = new URLSearchParams();

    if (selectedLocation) {
      queryParams.append("location", selectedLocation);
    }

    if (date?.from) {
      queryParams.append("checkIn", format(date.from, "yyyy-MM-dd"));
    }

    if (date?.to) {
      queryParams.append("checkOut", format(date.to, "yyyy-MM-dd"));
    }

    if (totalGuests > 0) {
      queryParams.append("guests", totalGuests.toString());
    }

    if (guests.infants > 0) {
      queryParams.append("infants", guests.infants.toString());
    }

    // Navigate to search page with query parameters
    const queryString = queryParams.toString();
    router.push(`/search${queryString ? `?${queryString}` : ""}`);
  };

  return (
    <div className="w-full max-w-4xl glass rounded-2xl p-4 md:p-6 shadow-luxury-lg mt-4">
      <div className="grid grid-cols-1 md:grid-cols-4 md:gap-4 items-start">
        {/* Location Popover */}
        <div className="relative">
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">
            WHERE
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start text-left font-normal p-3 h-auto hover:bg-transparent hover:text-foreground border border-transparent",
                  !selectedLocation && "text-muted-foreground"
                )}
              >
                <div className="flex items-center w-full">
                  <MapPin size={18} className="text-primary shrink-0 mr-2" />
                  <span className="flex-1 truncate text-left text-sm">
                    {selectedLocation || "Destination..."}
                  </span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                </div>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-4" align="start">
              <div className="space-y-2">
                {[
                  "New York",
                  "Los Angeles",
                  "Miami",
                  "Chicago",
                  "Las Vegas",
                  "San Francisco",
                  "London",
                  "Paris",
                  "Tokyo",
                  "Bali",
                  "Sydney",
                  "Dubai"
                ].map((location) => (
                  <Button
                    key={location}
                    variant="ghost"
                    className="w-full justify-start font-normal h-auto py-3 px-2 hover:bg-accent"
                    onClick={() => {
                      setSelectedLocation(location);
                      document.dispatchEvent(
                        new KeyboardEvent("keydown", { key: "Escape" })
                      );
                    }}
                  >
                    <MapPin className="h-4 w-4 mr-3 text-primary shrink-0" />
                    <span className="text-left">{location}</span>
                  </Button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Check-in Popover */}
        <div className="relative">
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">
            CHECK IN
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start text-left font-normal p-3 h-auto hover:bg-transparent hover:text-inherit cursor-pointer border border-transparent",
                  !date && "text-muted-foreground"
                )}
              >
                <div className="flex items-center w-full">
                  <CalendarIcon className="mr-2 h-4 w-4 text-primary shrink-0" />
                  <span className="text-left text-sm flex-1">
                    {date?.from ? (
                      date.to ? (
                        <>
                          {format(date.from, "LLL dd")} -{" "}
                          {format(date.to, "LLL dd")}
                        </>
                      ) : (
                        format(date.from, "LLL dd, y")
                      )
                    ) : (
                      "Pick a date"
                    )}
                  </span>
                </div>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                autoFocus
                mode="range"
                defaultMonth={date?.from}
                selected={date}
                onSelect={(selectedDate) => {
                  setDate(selectedDate);
                  if (selectedDate?.from && selectedDate?.to) {
                    setTimeout(() => {
                      document.dispatchEvent(
                        new KeyboardEvent("keydown", { key: "Escape" })
                      );
                    }, 100);
                  }
                }}
                numberOfMonths={2}
                disabled={(date) => {
                  // Disable dates before today
                  return date < new Date(new Date().setHours(0, 0, 0, 0));
                }}
                modifiers={{
                  today: new Date(),
                }}
                modifiersStyles={{
                  today: {
                    fontWeight: "bold",
                    textDecoration: "underline",
                  },
                }}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Guests Popover */}
        <div className="relative">
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">
            GUESTS
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start text-left font-normal p-3 h-auto hover:bg-transparent hover:text-foreground border border-transparent",
                  !totalGuests && "text-muted-foreground"
                )}
              >
                <div className="flex items-center w-full">
                  <Users size={18} className="mr-2 text-primary shrink-0" />
                  <span className="text-left text-sm truncate flex-1">
                    {totalGuests > 0
                      ? `${totalGuests} Guest${totalGuests > 1 ? "s" : ""}${
                          guests.infants > 0
                            ? `, ${guests.infants} Infant${
                                guests.infants > 1 ? "s" : ""
                              }`
                            : ""
                        }`
                      : "Add guests"}
                  </span>
                </div>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-6" align="start">
              <div className="space-y-6">
                {/* Adults */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Adults</div>
                    <div className="text-sm text-muted-foreground">
                      Ages 13+
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => {
                        updateGuests("adults", guests.adults - 1);
                      }}
                      disabled={guests.adults <= 1}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-medium">
                      {guests.adults}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => {
                        updateGuests("adults", guests.adults + 1);
                      }}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {/* Children */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Children</div>
                    <div className="text-sm text-muted-foreground">
                      Ages 2-12
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => {
                        updateGuests("children", guests.children - 1);
                      }}
                      disabled={guests.children <= 0}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-medium">
                      {guests.children}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => {
                        updateGuests("children", guests.children + 1);
                      }}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {/* Infants */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Infants</div>
                    <div className="text-sm text-muted-foreground">Under 2</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => {
                        updateGuests("infants", guests.infants - 1);
                      }}
                      disabled={guests.infants <= 0}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-medium">
                      {guests.infants}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => {
                        updateGuests("infants", guests.infants + 1);
                      }}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Search Button */}
        <div className="relative">
          <Button 
            onClick={handleSearch}
            className="w-full rounded-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white h-12 font-semibold shadow-luxury mt-0"
          >
            <Search size={18} className="mr-2" />
            Search
          </Button>
        </div>
      </div>
    </div>
  );
}