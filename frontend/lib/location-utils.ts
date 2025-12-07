// lib/explore-locations.ts
export interface ExploreLocation {
  id: string;
  country: string;
  city: string;
  imageUrl: string;
  description: string;
  slug: string; 
}

export const exploreLocations: ExploreLocation[] = [
  {
    id: "tokyo",
    country: "Tokyo, Japan",
    city: "Tokyo",
    imageUrl: "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764453731/jezael-melgoza-alY6_OpdwRQ-unsplash_edvlqz.jpg",
    description: "Vibrant metropolis blending tradition and futuristic technology",
     slug: "tokyo"
    
  },
  {
    id: "santorini",
    country: "Santorini, Greece",
    city: "Santorini",
    imageUrl: "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764506692/greece_spvb8r.jpg",
    description: "Iconic white-washed buildings with breathtaking caldera views",
     slug: "santorini"
  },
  {
    id: "bali",
    country: "Bali, Indonesia",
    city: "Bali",
    imageUrl: "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764506689/bali_aqin9c.jpg",
    description: "Tropical paradise with lush jungles and spiritual retreats",
    slug: "bali"
  },
  {
    id: "paris",
    country: "Paris, France",
    city: "Paris",
    imageUrl: "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764506688/paris_riybdv.jpg",
    description: "City of Light with iconic landmarks and romantic ambiance",
    slug: "paris"
  },
];