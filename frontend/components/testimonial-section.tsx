"use client";

import { useState, useEffect } from "react";
import { testimonials } from "@/lib/testimonials";
import TestimonialCard from "./testimonial-card";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Link from "next/link";

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-advance carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds of manual interaction
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  // For desktop: show 3 testimonials, for tablet: show 2, for mobile: show 1
  const getVisibleTestimonials = () => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const isTablet = typeof window !== "undefined" && window.innerWidth < 1024;

    if (isMobile) {
      // Mobile: show only current testimonial
      return [testimonials[currentIndex]];
    } else if (isTablet) {
      // Tablet: show current and next
      return [
        testimonials[currentIndex],
        testimonials[(currentIndex + 1) % testimonials.length],
      ];
    } else {
      // Desktop: show current, next, and next+1
      return [
        testimonials[currentIndex],
        testimonials[(currentIndex + 1) % testimonials.length],
        testimonials[(currentIndex + 2) % testimonials.length],
      ];
    }
  };

  const visibleTestimonials = getVisibleTestimonials();

  return (
    <section className="py-20 lg:py-28 bg-linear-to-br from-slate-50 to-blue-50/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Star className="fill-primary" size={16} />
            Trusted by Thousands
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            What Our Guests Say
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our guests have to say
            about their extraordinary experiences with PropertyHub.
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-8 mt-8 text-center">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary ">
                4.95
              </div>
              <div className="text-sm text-muted-foreground">
                Average Rating
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary">
                2K+
              </div>
              <div className="text-sm text-muted-foreground">Happy Guests</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary">
                98%
              </div>
              <div className="text-sm text-muted-foreground">Recommend Us</div>
            </div>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons - Desktop */}
          <div className="hidden md:flex absolute -left-4 -right-4 top-1/2 transform -translate-y-1/2 justify-between z-20">
            <button
              onClick={prevTestimonial}
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
              className="p-3 rounded-full bg-white/80 backdrop-blur-sm border border-white/20 hover:bg-white transition-all hover:scale-110 shadow-lg"
            >
              <ChevronLeft size={24} className="text-foreground" />
            </button>

            <button
              onClick={nextTestimonial}
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
              className="p-3 rounded-full bg-white/80 backdrop-blur-sm border border-white/20 hover:bg-white transition-all hover:scale-110 shadow-lg"
            >
              <ChevronRight size={24} className="text-foreground" />
            </button>
          </div>

          {/* Testimonials Grid/Carousel */}
          <div
            className={`
            grid gap-6 lg:gap-8
            ${
              visibleTestimonials.length === 1
                ? "grid-cols-1 max-w-2xl mx-auto"
                : ""
            }
            ${
              visibleTestimonials.length === 2
                ? "grid-cols-1 md:grid-cols-2"
                : ""
            }
            ${
              visibleTestimonials.length === 3
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                : ""
            }
          `}
          >
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`
                  transition-all duration-500 ease-in-out
                  ${
                    index === 0
                      ? "opacity-100 scale-100"
                      : "opacity-80 scale-95"
                  }
                `}
              >
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center items-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`
                  w-3 h-3 rounded-full transition-all duration-300
                  ${
                    index === currentIndex
                      ? "bg-primary scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }
                `}
              />
            ))}
          </div>
        </div>

        {/* Navigation Buttons - Mobile */}
        <div className=" hidden justify-center items-center gap-4 mt-8">
          <button
            onClick={prevTestimonial}
            className="p-3 rounded-full bg-white/80 backdrop-blur-sm border border-white/20 hover:bg-white transition-all hover:scale-110"
          >
            <ChevronLeft size={20} className="text-foreground" />
          </button>

          <button
            onClick={nextTestimonial}
            className="p-3 rounded-full bg-white/80 backdrop-blur-sm border border-white/20 hover:bg-white transition-all hover:scale-110"
          >
            <ChevronRight size={20} className="text-foreground" />
          </button>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
            <div className="text-left">
              <h3 className="font-semibold text-foreground">
                Ready to create your own story?
              </h3>
              <p className="text-muted-foreground text-sm">
                Join thousands of satisfied guests
              </p>
            </div>
            <Link href="/search">
              <button className="bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-luxury whitespace-nowrap">
                Explore Properties
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
