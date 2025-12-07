// components/testimonial-card.tsx
"use client";

import { Star, Quote } from "lucide-react";
import { Testimonial } from '@/lib/testimonials';
import Image from 'next/image';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="group relative">
      {/* Main Card */}
      <div className="
        glass-card
        p-6
        rounded-2xl
        border border-white/20
        hover:border-white/30
        transition-all
        duration-500
        hover:scale-[1.02]
        h-full
        flex
        flex-col
      ">
        {/* Quote Icon */}
        <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Quote size={32} className="text-primary" />
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              className={i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
            />
          ))}
        </div>

        {/* Comment */}
        <p className="text-foreground/80 leading-relaxed mb-6 flex-1 text-sm md:text-base">
          "{testimonial.comment}"
        </p>

        {/* User Info */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/10">
          <div className="relative">
            <Image
              src={testimonial.avatar}
              alt={testimonial.name}
              width={48}
              height={48}
              className="rounded-full object-cover border-2 border-white/20"
            />
            {/* Online Indicator */}
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground text-sm truncate">
              {testimonial.name}
            </h4>
            <p className="text-muted-foreground text-xs truncate">
              {testimonial.location}
            </p>
            <p className="text-primary text-xs font-medium truncate">
              {testimonial.stay}
            </p>
          </div>
        </div>

        {/* Date */}
        <div className="absolute bottom-4 right-4">
          <span className="text-xs text-muted-foreground/60">
            {testimonial.date}
          </span>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="
        absolute
        inset-0
        bg-linear-to-r
        from-primary/10
        to-accent/10
        rounded-2xl
        blur-xl
        opacity-0
        group-hover:opacity-100
        transition-opacity
        duration-500
        -z-10
      "></div>
    </div>
  );
}