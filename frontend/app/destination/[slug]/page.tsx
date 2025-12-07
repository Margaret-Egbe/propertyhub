"use client";

import { useState } from "react";
import {
  MapPin,
  Camera,
  ShoppingBag,
  Compass,
  Utensils,
  Mountain,
  Music,
  Calendar,
  Users,
  Star,
  Clock,
  ArrowRight,
  Play,
  ChevronLeft,
  ChevronRight,
  Navigation,
  Globe,
  Thermometer,
  CreditCard,
  Languages,
  X,
  Mail,
  Download,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Link from "next/link";

interface DestinationPageProps {
  params: {
    slug: string;
  };
}

// ========== DATA TYPES ==========
interface Highlight {
  icon: string;
  title: string;
  description: string;
}

interface Experience {
  title: string;
  description: string;
  duration: string;
  price: string;
}

interface MustVisit {
  name: string;
  category: string;
  highlights: string;
  bestTime: string;
}

interface QuickFacts {
  language: string;
  currency: string;
  timeZone: string;
  voltage: string;
  bestFor: string[];
}

interface DestinationData {
  name: string;
  tagline: string;
  heroImage: string;
  images: string[];
  description: string;
  quickFacts: QuickFacts;
  highlights: Highlight[];
  travelReasons: string[];
  bestSeason: string;
  climate: string;
  experiences: Experience[];
  mustVisit: MustVisit[];
  coordinates: [number, number];
}

interface TravelTip {
  title: string;
  description: string;
  icon: React.ElementType;
  details: string;
}

interface Activity {
  icon: React.ElementType;
  name: string;
  description: string;
  count: string;
  category: string;
}

interface ItineraryItem {
  day: string;
  title: string;
  duration: string;
  activities: string[];
  highlights: string[];
  image: string;
}

interface FeaturedStay {
  id: string;
  title: string;
  location: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  bedrooms: number;
  bathrooms: number;
  features: string[];
}

// ========== DESTINATION DATA ==========
const destinations: Record<string, DestinationData> = {
  santorini: {
    name: "Santorini",
    tagline: "Where the Aegean Sea meets the sky in perfect harmony",
    heroImage:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=2832&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=2832&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507501336603-6e31db2be093?q=80&w=2787&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531171060539-8595b5c8caf8?q=80&w=2787&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1569769107543-e0f61bab8e02?q=80&w=2787&auto=format&fit=crop",
    ],
    description:
      "Perched atop dramatic cliffs that cascade into the cerulean Aegean, Santorini is the epitome of Mediterranean elegance. This volcanic island captivates with its iconic whitewashed architecture, world-renowned sunsets in Oia, and exclusive wineries producing distinctive volcanic varietals. From black sand beaches to ancient Akrotiri ruins, every moment here is a masterpiece.",
    quickFacts: {
      language: "Greek (English widely spoken)",
      currency: "Euro (€)",
      timeZone: "Eastern European Time (UTC+2)",
      voltage: "230V",
      bestFor: [
        "Romantic Escapes",
        "Luxury Travel",
        "Photography",
        "Gourmet Dining",
      ],
    },
    highlights: [
      {
        icon: "🌅",
        title: "World-Famous Sunsets",
        description: "Oia's sunset views are unparalleled",
      },
      {
        icon: "🍷",
        title: "Volcanic Wines",
        description: "Unique terroir producing distinct varietals",
      },
      {
        icon: "🏛️",
        title: "Ancient History",
        description: "Preserved Minoan ruins at Akrotiri",
      },
      {
        icon: "🌊",
        title: "Caldera Views",
        description: "Dramatic cliffs overlooking the sea",
      },
    ],
    travelReasons: [
      "Romantic getaways",
      "Luxury villa stays",
      "Photographic journeys",
      "Culinary experiences",
      "Wine tasting tours",
      "Sailing adventures",
    ],
    bestSeason: "Late April to Early November",
    climate:
      "Mediterranean climate with hot, dry summers (25-30°C) and mild winters. Peak season: June to September",
    experiences: [
      {
        title: "Private Caldera Sailing",
        description: "Sunset cruise with premium wine pairing",
        duration: "4 hours",
        price: "From €250",
      },
      {
        title: "Volcanic Wine Tour",
        description: "Visit 3 family-owned wineries with tasting",
        duration: "5 hours",
        price: "From €180",
      },
      {
        title: "Photography Masterclass",
        description: "Professional photo tour of iconic locations",
        duration: "6 hours",
        price: "From €320",
      },
      {
        title: "Private Helicopter Tour",
        description: "Aerial views of the entire caldera",
        duration: "45 min",
        price: "From €450",
      },
    ],
    mustVisit: [
      {
        name: "Oia Village",
        category: "Iconic Village",
        highlights: "Sunset viewing, luxury boutiques, cave hotels",
        bestTime: "Early morning or sunset",
      },
      {
        name: "Akrotiri Archaeological Site",
        category: "Historical Site",
        highlights: "Ancient Minoan city preserved in volcanic ash",
        bestTime: "Morning hours",
      },
      {
        name: "Red Beach",
        category: "Natural Wonder",
        highlights: "Dramatic red cliffs, crystal clear waters",
        bestTime: "Late afternoon",
      },
      {
        name: "Santo Wines Winery",
        category: "Gourmet Experience",
        highlights: "Caldera views, wine tasting, local cheeses",
        bestTime: "Sunset hours",
      },
    ],
    coordinates: [36.3932, 25.4615],
  },
  paris: {
    name: "Paris",
    tagline: "The timeless city where art, culture, and romance converge",
    heroImage:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2673&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2673&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?q=80&w=2601&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550340499-a6c60fc8287c?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=2670&auto=format&fit=crop",
    ],
    description:
      "Paris, the City of Light, continues to enchant with its seamless blend of historical grandeur and contemporary sophistication. From the iconic Eiffel Tower to the artistic enclaves of Montmartre, every arrondissement tells a story. Experience world-class museums, Michelin-starred dining, and the timeless elegance that has inspired artists and dreamers for centuries.",
    quickFacts: {
      language: "French (English in tourist areas)",
      currency: "Euro (€)",
      timeZone: "Central European Time (UTC+1)",
      voltage: "230V",
      bestFor: [
        "Art & Culture",
        "Romantic Getaways",
        "Fashion",
        "Culinary Excellence",
        "Architecture",
      ],
    },
    highlights: [
      {
        icon: "🗼",
        title: "Architectural Marvels",
        description: "Eiffel Tower, Notre-Dame, Sacré-Cœur, Arc de Triomphe",
      },
      {
        icon: "🎨",
        title: "Art Capital",
        description: "Louvre, Musée d'Orsay, Centre Pompidou, Rodin Museum",
      },
      {
        icon: "🍷",
        title: "Gourmet Paradise",
        description: "134 Michelin-starred restaurants & historic patisseries",
      },
      {
        icon: "👗",
        title: "Fashion Epicenter",
        description: "Haute couture, luxury boutiques on Champs-Élysées",
      },
    ],
    travelReasons: [
      "Art and museum tours",
      "Romantic city breaks",
      "Fashion shopping",
      "Culinary exploration",
      "Historical architecture",
      "River cruises",
      "Garden strolls",
    ],
    bestSeason: "April-June & September-October",
    climate:
      "Temperate oceanic climate with mild springs (12-20°C) and crisp autumns. Peak season: June to August (18-25°C)",
    experiences: [
      {
        title: "Private Louvre VIP Tour",
        description: "Skip-the-line access with art historian guide",
        duration: "3 hours",
        price: "From €350",
      },
      {
        title: "Seine River Gourmet Cruise",
        description: "Michelin-starred dining with illuminated monuments",
        duration: "2.5 hours",
        price: "From €220",
      },
      {
        title: "Parisian Fashion Atelier Tour",
        description: "Behind-the-scenes at luxury fashion houses",
        duration: "4 hours",
        price: "From €320",
      },
      {
        title: "Versailles Palace Private Tour",
        description: "Royal apartments & gardens with historian guide",
        duration: "6 hours",
        price: "From €450",
      },
    ],
    mustVisit: [
      {
        name: "Eiffel Tower & Trocadéro",
        category: "Iconic Landmark",
        highlights: "Panoramic city views, Champagne bar, evening light show",
        bestTime: "Golden hour or after dark",
      },
      {
        name: "The Louvre Museum",
        category: "Art Museum",
        highlights: "Mona Lisa, Venus de Milo, 35,000+ artworks",
        bestTime: "Wednesday or Friday evening",
      },
      {
        name: "Montmartre & Sacré-Cœur",
        category: "Historic District",
        highlights:
          "Artists' square, basilica views, charming cafés, Moulin Rouge",
        bestTime: "Early morning",
      },
      {
        name: "Notre-Dame & Île de la Cité",
        category: "Gothic Architecture",
        highlights: "Historic heart of Paris, Sainte-Chapelle, Latin Quarter",
        bestTime: "Morning to avoid crowds",
      },
    ],
    coordinates: [48.8566, 2.3522],
  },
  bali: {
    name: "Bali",
    tagline:
      "Where ancient temples, emerald rice terraces, and turquoise waters create spiritual harmony",
    heroImage:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2838&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2838&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2692&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2670&auto=format&fit=crop",
    ],
    description:
      "Bali, the Island of the Gods, is a mesmerizing tapestry of spiritual traditions, breathtaking landscapes, and unparalleled hospitality. From the artistic heart of Ubud to the surf breaks of Uluwatu, each region offers a distinct experience. Discover ancient temples shrouded in morning mist, terraced rice fields that cascade like green staircases, and volcanic beaches where the Indian Ocean meets black sand shores.",
    quickFacts: {
      language: "Indonesian, Balinese (English widely spoken)",
      currency: "Indonesian Rupiah (IDR)",
      timeZone: "Central Indonesia Time (UTC+8)",
      voltage: "230V",
      bestFor: [
        "Spiritual Retreats",
        "Wellness & Yoga",
        "Adventure Travel",
        "Cultural Immersion",
      ],
    },
    highlights: [
      {
        icon: "🛕",
        title: "Sacred Temples",
        description:
          "Over 10,000 Hindu temples including Tanah Lot and Uluwatu",
      },
      {
        icon: "🌾",
        title: "Rice Terraces",
        description: "UNESCO-listed Tegallalang and Jatiluwih rice fields",
      },
      {
        icon: "🧘",
        title: "Wellness Sanctuary",
        description: "World-renowned yoga retreats and healing centers",
      },
      {
        icon: "🏄",
        title: "Surfing Paradise",
        description: "Legendary waves from beginners to professional breaks",
      },
    ],
    travelReasons: [
      "Spiritual awakening",
      "Wellness retreats",
      "Surfing adventures",
      "Cultural ceremonies",
      "Luxury villas",
      "Culinary exploration",
    ],
    bestSeason: "April to October (Dry Season)",
    climate:
      "Tropical climate with two seasons: dry (April-October) and wet (November-March). Average temperature: 26-28°C year-round",
    experiences: [
      {
        title: "Private Temple Ceremony",
        description: "Participate in authentic Balinese blessing ceremony",
        duration: "3 hours",
        price: "From $150",
      },
      {
        title: "Volcano Sunrise Trek",
        description: "Mount Batur hike with sunrise breakfast",
        duration: "8 hours",
        price: "From $120",
      },
      {
        title: "Balinese Cooking Masterclass",
        description: "Traditional cooking in a local family compound",
        duration: "4 hours",
        price: "From $85",
      },
      {
        title: "Private Yacht to Nusa Penida",
        description: "Crystal-clear waters and manta ray sightings",
        duration: "Full day",
        price: "From $450",
      },
    ],
    mustVisit: [
      {
        name: "Ubud Sacred Monkey Forest",
        category: "Natural & Cultural Sanctuary",
        highlights: "Ancient temple complex, 700+ monkeys, lush forest trails",
        bestTime: "Early morning or late afternoon",
      },
      {
        name: "Tanah Lot Temple",
        category: "Iconic Sea Temple",
        highlights:
          "Oceanfront temple on rocky outcrop, dramatic sunset ceremonies",
        bestTime: "Sunset hours",
      },
      {
        name: "Tegallalang Rice Terraces",
        category: "UNESCO Heritage",
        highlights:
          "Tiered emerald rice fields, traditional farming methods, photo spots",
        bestTime: "Morning light for photography",
      },
      {
        name: "Uluwatu Temple & Kecak Dance",
        category: "Cultural Performance",
        highlights: "Cliffside temple, traditional fire dance at sunset",
        bestTime: "Late afternoon for sunset performance",
      },
    ],
    coordinates: [-8.4095, 115.1889],
  },
  tokyo: {
    name: "Tokyo",
    tagline:
      "A dazzling metropolis where ancient tradition and futuristic innovation coexist in perfect balance",
    heroImage:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=2994&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=2994&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?q=80&w=2672&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=2670&auto=format&fit=crop",
    ],
    description:
      "Tokyo, a city of mesmerizing contrasts, seamlessly blends centuries-old traditions with cutting-edge technology. From the serene Senso-ji Temple to the bustling Shibuya Crossing, every neighborhood tells a different story. Experience Michelin-starred sushi bars alongside humble ramen shops, ancient tea ceremonies in skyscraper shadows, and the harmonious coexistence of quiet Zen gardens with neon-lit entertainment districts.",
    quickFacts: {
      language: "Japanese (English signage common)",
      currency: "Japanese Yen (¥)",
      timeZone: "Japan Standard Time (UTC+9)",
      voltage: "100V",
      bestFor: [
        "Technology & Innovation",
        "Culinary Excellence",
        "Urban Exploration",
        "Cultural Contrast",
      ],
    },
    highlights: [
      {
        icon: "🗼",
        title: "Modern Architecture",
        description: "Tokyo Skytree, Shibuya Sky, and innovative urban design",
      },
      {
        icon: "🍣",
        title: "Culinary Capital",
        description: "Most Michelin stars in the world, from sushi to kaiseki",
      },
      {
        icon: "🏮",
        title: "Traditional Preservation",
        description:
          "Historic districts, tea ceremonies, and seasonal festivals",
      },
      {
        icon: "🛍️",
        title: "Shopping Innovation",
        description: "From high-tech Akihabara to luxury Ginza boutiques",
      },
    ],
    travelReasons: [
      "Technological marvels",
      "Culinary adventures",
      "Traditional culture",
      "Urban photography",
      "Seasonal festivals",
      "Design & architecture",
    ],
    bestSeason: "March-May (Cherry Blossoms) & October-November (Fall Foliage)",
    climate:
      "Temperate with four distinct seasons. Spring: 10-20°C, Summer: 25-35°C, Autumn: 15-25°C, Winter: 5-15°C",
    experiences: [
      {
        title: "Private Tsukiji Market Tour",
        description: "Early morning tuna auction and sushi breakfast",
        duration: "5 hours",
        price: "From ¥25,000",
      },
      {
        title: "Geisha Evening in Asakusa",
        description: "Traditional dinner with Geisha performance",
        duration: "3 hours",
        price: "From ¥45,000",
      },
      {
        title: "Architecture Photography Tour",
        description: "Guided photo walk of Tokyo's iconic structures",
        duration: "6 hours",
        price: "From ¥30,000",
      },
      {
        title: "Mount Fuji Private Day Trip",
        description: "Scenic drive and Hakone hot springs",
        duration: "10 hours",
        price: "From ¥80,000",
      },
    ],
    mustVisit: [
      {
        name: "Shibuya Crossing",
        category: "Urban Phenomenon",
        highlights:
          "World's busiest pedestrian crossing, panoramic Starbucks view, Hachiko statue",
        bestTime: "Evening for the neon spectacle",
      },
      {
        name: "Senso-ji Temple",
        category: "Historic Landmark",
        highlights:
          "Tokyo's oldest temple, Nakamise shopping street, traditional festivals",
        bestTime: "Early morning to avoid crowds",
      },
      {
        name: "Meiji Jingu Shrine",
        category: "Spiritual Oasis",
        highlights:
          "Forest sanctuary in city center, Shinto rituals, wedding processions",
        bestTime: "New Year for Hatsumode",
      },
      {
        name: "Tokyo Skytree",
        category: "Modern Marvel",
        highlights: "World's tallest tower, 360° city views, observation decks",
        bestTime: "Sunset for day-to-night transition",
      },
    ],
    coordinates: [35.6762, 139.6503],
  },
};

// ========== FEATURED STAYS ==========
const featuredStaysByDestination: Record<string, FeaturedStay[]> = {
  santorini: [
    {
      id: "1",
      title: "Caldera Infinity Villa",
      location: "Oia, Santorini",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2670&auto=format&fit=crop",
      price: 850,
      rating: 4.98,
      reviews: 142,
      bedrooms: 2,
      bathrooms: 2,
      features: [
        "Infinity Pool",
        "Private Chef",
        "Caldera Views",
        "24/7 Concierge",
      ],
    },
    {
      id: "2",
      title: "Luxury Cave Suite",
      location: "Imerovigli, Santorini",
      image:
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2670&auto=format&fit=crop",
      price: 650,
      rating: 4.95,
      reviews: 98,
      bedrooms: 1,
      bathrooms: 1,
      features: [
        "Cave Architecture",
        "Sunset Terrace",
        "Jacuzzi",
        "Wine Cellar",
      ],
    },
    {
      id: "3",
      title: "Seaside Cliff Residence",
      location: "Fira, Santorini",
      image:
        "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2694&auto=format&fit=crop",
      price: 1200,
      rating: 4.99,
      reviews: 78,
      bedrooms: 3,
      bathrooms: 3,
      features: [
        "Private Beach Access",
        "Infinity Pool",
        "Cinema Room",
        "Personal Butler",
      ],
    },
    {
      id: "4",
      title: "Vineyard Estate",
      location: "Megalochori, Santorini",
      image:
        "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=2670&auto=format&fit=crop",
      price: 2200,
      rating: 5.0,
      reviews: 56,
      bedrooms: 5,
      bathrooms: 5,
      features: [
        "Private Vineyard",
        "Wine Tasting Room",
        "Chef's Kitchen",
        "Wellness Spa",
      ],
    },
  ],
  paris: [
    {
      id: "5",
      title: "Champs-Élysées Penthouse",
      location: "8th Arrondissement, Paris",
      image:
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2670&auto=format&fit=crop",
      price: 1200,
      rating: 4.97,
      reviews: 89,
      bedrooms: 3,
      bathrooms: 3,
      features: [
        "Eiffel Tower Views",
        "Private Terrace",
        "Smart Home",
        "24/7 Concierge",
      ],
    },
    {
      id: "6",
      title: "Saint-Germain Luxury Loft",
      location: "6th Arrondissement, Paris",
      image:
        "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2670&auto=format&fit=crop",
      price: 950,
      rating: 4.96,
      reviews: 124,
      bedrooms: 2,
      bathrooms: 2,
      features: [
        "Haussmann Architecture",
        "Original Fireplace",
        "Wine Cellar",
        "Courtyard Garden",
      ],
    },
    {
      id: "7",
      title: "Montmartre Artist's Atelier",
      location: "18th Arrondissement, Paris",
      image:
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2670&auto=format&fit=crop",
      price: 850,
      rating: 4.94,
      reviews: 156,
      bedrooms: 2,
      bathrooms: 1,
      features: [
        "Original Artworks",
        "Sacré-Cœur Views",
        "Art Studio",
        "Rooftop Terrace",
      ],
    },
    {
      id: "8",
      title: "Seine River View Apartment",
      location: "4th Arrondissement, Paris",
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2670&auto=format&fit=crop",
      price: 1100,
      rating: 4.98,
      reviews: 67,
      bedrooms: 2,
      bathrooms: 2,
      features: ["River Views", "Balcony", "Modern Kitchen", "Luxury Linens"],
    },
  ],
  bali: [
    {
      id: "9",
      title: "Ubud Jungle Retreat",
      location: "Ubud, Bali",
      image:
        "https://images.unsplash.com/photo-1564501049418-3c27787d01e8?q=80&w=2670&auto=format&fit=crop",
      price: 320,
      rating: 4.95,
      reviews: 189,
      bedrooms: 2,
      bathrooms: 2,
      features: [
        "Jungle Views",
        "Private Pool",
        "Yoga Pavilion",
        "Organic Garden",
      ],
    },
    {
      id: "10",
      title: "Cliffside Ocean Villa",
      location: "Uluwatu, Bali",
      image:
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2670&auto=format&fit=crop",
      price: 480,
      rating: 4.98,
      reviews: 124,
      bedrooms: 3,
      bathrooms: 3,
      features: [
        "Ocean Views",
        "Infinity Pool",
        "Beach Access",
        "Sunset Terrace",
      ],
    },
    {
      id: "11",
      title: "Traditional Balinese Compound",
      location: "Canggu, Bali",
      image:
        "https://images.unsplash.com/photo-1588419471131-d1b6fca5d839?q=80&w=2671&auto=format&fit=crop",
      price: 550,
      rating: 4.92,
      reviews: 167,
      bedrooms: 4,
      bathrooms: 4,
      features: [
        "Private Temple",
        "Rice Field Views",
        "Chef's Kitchen",
        "Spa Suite",
      ],
    },
    {
      id: "12",
      title: "Luxury Beachfront Estate",
      location: "Seminyak, Bali",
      image:
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2670&auto=format&fit=crop",
      price: 750,
      rating: 4.99,
      reviews: 98,
      bedrooms: 5,
      bathrooms: 5,
      features: [
        "Direct Beach Access",
        "Cinema Room",
        "Wine Cellar",
        "Butler Service",
      ],
    },
  ],
  tokyo: [
    {
      id: "13",
      title: "Ginza Penthouse Suite",
      location: "Ginza, Tokyo",
      image:
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2670&auto=format&fit=crop",
      price: 850,
      rating: 4.97,
      reviews: 143,
      bedrooms: 2,
      bathrooms: 2,
      features: [
        "City Skyline Views",
        "Private Elevator",
        "Smart Home",
        "Concierge",
      ],
    },
    {
      id: "14",
      title: "Traditional Ryokan Experience",
      location: "Asakusa, Tokyo",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2670&auto=format&fit=crop",
      price: 450,
      rating: 4.96,
      reviews: 210,
      bedrooms: 1,
      bathrooms: 1,
      features: [
        "Onsen Bath",
        "Kaiseki Dining",
        "Garden Views",
        "Yukata Provided",
      ],
    },
    {
      id: "15",
      title: "Shibuya Sky Residence",
      location: "Shibuya, Tokyo",
      image:
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2670&auto=format&fit=crop",
      price: 680,
      rating: 4.94,
      reviews: 178,
      bedrooms: 3,
      bathrooms: 2,
      features: [
        "Shibuya Views",
        "Rooftop Terrace",
        "Home Theater",
        "Smart Kitchen",
      ],
    },
    {
      id: "16",
      title: "Minimalist Luxury Loft",
      location: "Omotesando, Tokyo",
      image:
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2670&auto=format&fit=crop",
      price: 620,
      rating: 4.98,
      reviews: 156,
      bedrooms: 2,
      bathrooms: 2,
      features: [
        "Designer Furniture",
        "Private Gallery",
        "Wine Collection",
        "24/7 Butler",
      ],
    },
  ],
};

// ========== ACTIVITIES BY DESTINATION ==========
const activitiesByDestination: Record<string, Activity[]> = {
  santorini: [
    {
      icon: Camera,
      name: "Photography Tours",
      description: "Capture iconic landscapes with professional guidance",
      count: "8+ tours",
      category: "Art & Culture",
    },
    {
      icon: Mountain,
      name: "Volcano Hiking",
      description: "Guided treks on Nea Kameni volcano",
      count: "4 trails",
      category: "Adventure",
    },
    {
      icon: Utensils,
      name: "Gourmet Dining",
      description: "Michelin-starred and local culinary experiences",
      count: "25+ restaurants",
      category: "Food & Wine",
    },
    {
      icon: Music,
      name: "Cultural Events",
      description: "Local festivals and traditional performances",
      count: "Seasonal",
      category: "Culture",
    },
    {
      icon: Compass,
      name: "Private Sailing",
      description: "Exclusive yacht charters around the caldera",
      count: "12+ yachts",
      category: "Luxury",
    },
    {
      icon: ShoppingBag,
      name: "Artisan Shopping",
      description: "Local crafts, jewelry, and designer boutiques",
      count: "40+ boutiques",
      category: "Shopping",
    },
  ],
  paris: [
    {
      icon: Camera,
      name: "Photo Walks",
      description: "Capture Parisian architecture and hidden gems",
      count: "15+ routes",
      category: "Art & Culture",
    },
    {
      icon: Utensils,
      name: "Gourmet Tours",
      description: "Michelin-starred dining and patisserie crawls",
      count: "134+ starred",
      category: "Food & Wine",
    },
    {
      icon: ShoppingBag,
      name: "Fashion Shopping",
      description: "Luxury boutiques and vintage finds",
      count: "200+ boutiques",
      category: "Shopping",
    },
    {
      icon: Compass,
      name: "Historic Walks",
      description: "Medieval streets and revolutionary history",
      count: "10+ districts",
      category: "Culture",
    },
    {
      icon: Music,
      name: "Opera & Ballet",
      description: "World-class performances at Palais Garnier",
      count: "Year-round",
      category: "Entertainment",
    },
    {
      icon: Mountain,
      name: "Day Trips",
      description: "Versailles, Giverny, and Champagne region",
      count: "8+ destinations",
      category: "Adventure",
    },
  ],
  bali: [
    {
      icon: Camera,
      name: "Temple Photography",
      description: "Capture ancient temples and rituals",
      count: "10,000+ temples",
      category: "Spiritual",
    },
    {
      icon: Mountain,
      name: "Volcano Trekking",
      description: "Sunrise hikes up Mount Batur and Agung",
      count: "3 volcanoes",
      category: "Adventure",
    },
    {
      icon: Utensils,
      name: "Cooking Classes",
      description: "Traditional Balinese cuisine workshops",
      count: "50+ classes",
      category: "Food & Culture",
    },
    {
      icon: Music,
      name: "Cultural Performances",
      description: "Traditional dance and gamelan music",
      count: "Daily shows",
      category: "Entertainment",
    },
    {
      icon: Compass,
      name: "Island Hopping",
      description: "Private boats to Nusa Penida and Lembongan",
      count: "3 islands",
      category: "Adventure",
    },
    {
      icon: ShoppingBag,
      name: "Artisan Markets",
      description: "Local crafts, textiles, and silverwork",
      count: "20+ markets",
      category: "Shopping",
    },
  ],
  tokyo: [
    {
      icon: Camera,
      name: "Urban Photography",
      description: "Neon streets and traditional alleys",
      count: "12+ districts",
      category: "Art & Culture",
    },
    {
      icon: Utensils,
      name: "Food Adventures",
      description: "From sushi bars to ramen shops",
      count: "230+ Michelin",
      category: "Food & Drink",
    },
    {
      icon: ShoppingBag,
      name: "Tech Shopping",
      description: "Akihabara electronics and Shibuya fashion",
      count: "100+ stores",
      category: "Shopping",
    },
    {
      icon: Music,
      name: "Karaoke & Entertainment",
      description: "Traditional shows and modern fun",
      count: "24/7 venues",
      category: "Entertainment",
    },
    {
      icon: Compass,
      name: "Garden Strolls",
      description: "Traditional gardens and palace grounds",
      count: "15+ gardens",
      category: "Nature",
    },
    {
      icon: Mountain,
      name: "Day Excursions",
      description: "Mount Fuji, Hakone, and Nikko",
      count: "5+ destinations",
      category: "Adventure",
    },
  ],
};

// ========== ITINERARIES BY DESTINATION ==========
const itinerariesByDestination: Record<string, ItineraryItem[]> = {
  santorini: [
    {
      day: "Day 1: Arrival & Immersion",
      title: "Santorini Grand Welcome",
      duration: "6-8 hours",
      activities: [
        "Private airport transfer to your villa",
        "Sunset welcome cocktail on caldera terrace",
        "Gourmet dinner at a cliffside restaurant",
      ],
      highlights: [
        "VIP Arrival Service",
        "Personalized Welcome",
        "Sunset Dining",
      ],
      image:
        "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2694&auto=format&fit=crop",
    },
    {
      day: "Day 2: Cultural Discovery",
      title: "Ancient History & Volcanic Wines",
      duration: "8-10 hours",
      activities: [
        "Private tour of Akrotiri archaeological site",
        "Volcanic wine tasting at three estates",
        "Traditional Greek cooking class",
      ],
      highlights: [
        "Archaeological Access",
        "Wine Masterclass",
        "Culinary Experience",
      ],
      image:
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2670&auto=format&fit=crop",
    },
    {
      day: "Day 3: Luxury & Relaxation",
      title: "Exclusive Experiences",
      duration: "5-7 hours",
      activities: [
        "Private sailing tour of the caldera",
        "Seafood lunch on board",
        "Spa treatment at luxury wellness center",
      ],
      highlights: [
        "Private Yacht Charter",
        "Gourmet Seafood",
        "Wellness Retreat",
      ],
      image:
        "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=2670&auto=format&fit=crop",
    },
  ],
  paris: [
    {
      day: "Day 1: Parisian Arrival",
      title: "City of Light First Impressions",
      duration: "6-8 hours",
      activities: [
        "Private transfer with Seine River views",
        "Eiffel Tower champagne experience",
        "Dinner in Saint-Germain-des-Prés",
      ],
      highlights: ["Iconic Welcome", "Romantic Views", "Historic Dining"],
      image:
        "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?q=80&w=2601&auto=format&fit=crop",
    },
    {
      day: "Day 2: Art & Architecture",
      title: "Cultural Immersion",
      duration: "8-10 hours",
      activities: [
        "Private Louvre tour with art historian",
        "Notre-Dame and Île de la Cité exploration",
        "Montmartre artists' quarter visit",
      ],
      highlights: [
        "Art Masterpieces",
        "Gothic Architecture",
        "Bohemian Culture",
      ],
      image:
        "https://images.unsplash.com/photo-1550340499-a6c60fc8287c?q=80&w=2670&auto=format&fit=crop",
    },
    {
      day: "Day 3: Gastronomy & Gardens",
      title: "Parisian Elegance",
      duration: "5-7 hours",
      activities: [
        "Market tour and French cooking class",
        "Luxury shopping on Champs-Élysées",
        "Farewell dinner with Seine views",
      ],
      highlights: ["Culinary Mastery", "Fashion Experience", "Finale Dining"],
      image:
        "https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=2670&auto=format&fit=crop",
    },
  ],
  bali: [
    {
      day: "Day 1: Spiritual Awakening",
      title: "Balinese Culture & Temples",
      duration: "6-8 hours",
      activities: [
        "Traditional welcome ceremony",
        "Ubud Monkey Forest exploration",
        "Sunset at Tanah Lot Temple",
      ],
      highlights: ["Cultural Immersion", "Wildlife Encounter", "Sacred Sunset"],
      image:
        "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2670&auto=format&fit=crop",
    },
    {
      day: "Day 2: Nature & Adventure",
      title: "Volcanoes & Rice Terraces",
      duration: "8-10 hours",
      activities: [
        "Mount Batur sunrise trek",
        "Tegallalang rice terrace photography",
        "Traditional Balinese massage",
      ],
      highlights: ["Volcanic Sunrise", "UNESCO Heritage", "Wellness Therapy"],
      image:
        "https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2692&auto=format&fit=crop",
    },
    {
      day: "Day 3: Ocean & Relaxation",
      title: "Beachside Bliss",
      duration: "5-7 hours",
      activities: [
        "Private beach club access",
        "Surfing or snorkeling lessons",
        "Farewell seafood barbecue",
      ],
      highlights: ["Ocean Activities", "Beach Luxury", "Tropical Farewell"],
      image:
        "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2670&auto=format&fit=crop",
    },
  ],
  tokyo: [
    {
      day: "Day 1: Modern Metropolis",
      title: "Tokyo Tech & Tradition",
      duration: "6-8 hours",
      activities: [
        "Shibuya Crossing and Hachiko statue",
        "Harajuku fashion district exploration",
        "Traditional izakaya dining experience",
      ],
      highlights: ["Urban Icon", "Youth Culture", "Authentic Dining"],
      image:
        "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?q=80&w=2672&auto=format&fit=crop",
    },
    {
      day: "Day 2: Historic Tokyo",
      title: "Ancient Traditions",
      duration: "8-10 hours",
      activities: [
        "Asakusa Senso-ji Temple visit",
        "Traditional tea ceremony experience",
        "Tsukiji fish market sushi breakfast",
      ],
      highlights: ["Sacred Temple", "Cultural Ritual", "Fresh Seafood"],
      image:
        "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=2670&auto=format&fit=crop",
    },
    {
      day: "Day 3: Urban Exploration",
      title: "Tokyo's Contrasts",
      duration: "5-7 hours",
      activities: [
        "Akihabara electronics district",
        "Ginza luxury shopping",
        "Farewell omakase dining",
      ],
      highlights: ["Tech Wonderland", "Luxury Retail", "Gourmet Finale"],
      image:
        "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=2670&auto=format&fit=crop",
    },
  ],
};

// ========== HELPER FUNCTIONS ==========
const getTravelTips = (destination: DestinationData): TravelTip[] => [
  {
    title: "Best Time to Visit",
    description: destination.bestSeason,
    icon: Calendar,
    details: destination.climate.split(".")[0],
  },
  {
    title: "Local Currency",
    description: destination.quickFacts.currency,
    icon: CreditCard,
    details: "Credit cards widely accepted",
  },
  {
    title: "Language",
    description: destination.quickFacts.language,
    icon: Languages,
    details: "English proficiency: High",
  },
  {
    title: "Climate",
    description: destination.climate.includes("Temperate")
      ? "Temperate"
      : destination.climate.includes("Mediterranean")
      ? "Mediterranean"
      : "Tropical",
    icon: Thermometer,
    details: destination.climate.split(".")[0],
  },
];

// ========== REUSABLE COMPONENTS ==========
const StayCard = ({ stay }: { stay: FeaturedStay }) => (
  <div className="group relative">
    <div className="relative overflow-hidden rounded-2xl mb-4">
      <img
        src={stay.image}
        alt={stay.title}
        className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
    <div className="space-y-3">
      <div className="flex items-start justify-between">
        <h3 className="font-medium text-slate-900 text-lg">{stay.title}</h3>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-amber-500" fill="currentColor" />
          <span className="text-sm font-medium">{stay.rating}</span>
        </div>
      </div>
      <div className="flex items-center text-slate-600 text-sm">
        <MapPin className="w-4 h-4 mr-2" />
        {stay.location}
      </div>
      <div className="flex items-center justify-between pt-3">
        <div>
          <span className="text-2xl font-medium text-slate-900">
            ${stay.price}
          </span>
          <span className="text-slate-500"> / night</span>
        </div>
        <Button
          size="sm"
          className="rounded-full bg-slate-900 text-white hover:bg-slate-800"
        >
          View Details
        </Button>
      </div>
    </div>
  </div>
);

const ActivityCard = ({ activity }: { activity: Activity }) => {
  const Icon = activity.icon;
  return (
    <div className="group relative p-8 rounded-2xl border border-slate-100 bg-white hover:border-slate-200 hover:shadow-xl transition-all duration-300">
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-7 h-7 text-white" />
      </div>
      <div className="mb-4">
        <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
          {activity.category}
        </span>
      </div>
      <h3 className="text-xl font-medium text-slate-900 mb-3">
        {activity.name}
      </h3>
      <p className="text-slate-600 mb-4">{activity.description}</p>
      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <span className="text-sm font-medium text-slate-500">
          {activity.count}
        </span>
        <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all" />
      </div>
    </div>
  );
};

const ItineraryCard = ({
  item,
  index,
}: {
  item: ItineraryItem;
  index: number;
}) => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 group">
    <div className="lg:col-span-2">
      <div className="flex items-start gap-6">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center text-white text-2xl font-medium shrink-0">
          {index + 1}
        </div>
        <div className="flex-1">
          <div className="mb-4">
            <span className="text-sm font-medium text-slate-500">
              {item.day}
            </span>
            <h3 className="text-2xl font-medium text-slate-900 mt-2">
              {item.title}
            </h3>
          </div>
          <ul className="space-y-3 mb-6">
            {item.activities.map((activity, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-slate-900 mt-2 shrink-0" />
                <span className="text-slate-700">{activity}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            {item.highlights.map((highlight, idx) => (
              <span
                key={idx}
                className="text-sm font-medium text-slate-600 bg-slate-100 px-4 py-2 rounded-full"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
    <div className="relative h-64 lg:h-auto rounded-2xl overflow-hidden">
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
        <Clock className="w-4 h-4 inline mr-2" />
        {item.duration}
      </div>
    </div>
  </div>
);

// ========== MAIN COMPONENT ==========
export default function DestinationPage({ params }: DestinationPageProps) {
  const [liked, setLiked] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [itineraryModalOpen, setItineraryModalOpen] = useState(false);

  // Itinerary form state
  const [itineraryData, setItineraryData] = useState({
    name: "",
    email: "",
    phone: "",
    travelDates: {
      start: "",
      end: "",
    },
    travelers: 2,
    budget: "luxury",
    interests: [] as string[],
    specialRequests: "",
  });

  const destination = destinations[params.slug] || destinations.santorini;
  const featuredStays =
    featuredStaysByDestination[params.slug] ||
    featuredStaysByDestination.santorini;
  const activities =
    activitiesByDestination[params.slug] || activitiesByDestination.santorini;
  const itinerary =
    itinerariesByDestination[params.slug] || itinerariesByDestination.santorini;
  const travelTips = getTravelTips(destination);

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % destination.images.length);
  };

  const prevImage = () => {
    setActiveImage(
      (prev) =>
        (prev - 1 + destination.images.length) % destination.images.length
    );
  };

  const handleItinerarySubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // In a real app, this would send data to your backend
    console.log("Itinerary request:", {
      destination: destination.name,
      ...itineraryData,
    });

    // Show success message
    alert(
      `Thank you! Our travel concierge will contact you within 24 hours to customize your ${destination.name} itinerary.`
    );

    // Close modal and reset form
    setItineraryModalOpen(false);
    setItineraryData({
      name: "",
      email: "",
      phone: "",
      travelDates: { start: "", end: "" },
      travelers: 2,
      budget: "luxury",
      interests: [],
      specialRequests: "",
    });
  };

  const interestOptions = [
    "Luxury Accommodation",
    "Fine Dining",
    "Cultural Experiences",
    "Adventure Activities",
    "Wellness & Spa",
    "Shopping",
    "Photography",
    "Family-Friendly",
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[430px] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/20 to-black/60 z-10" />
          <img
            src={destination.images[activeImage]}
            alt={destination.name}
            className="w-full h-full object-cover transition-all duration-700"
          />
        </div>

        <button
          onClick={prevImage}
          className="absolute left-8 top-3/5 -translate-y-1/3 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20  items-center justify-center hover:bg-white/20 transition-all group sm:flex hidden"
        >
          <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>

        <button
          onClick={nextImage}
          className="absolute right-8 top-3/5 -translate-y-1/3 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 items-center justify-center hover:bg-white/20 transition-all group sm:flex hidden"
        >
          <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {destination.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeImage === index
                  ? "bg-white w-8"
                  : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>

        <div className="relative z-10 h-full flex flex-col justify-end pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto w-full ">
            <div className="max-w-2xl">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-light text-white mb-6 tracking-tight leading-none">
                {destination.name}
              </h1>

              <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-xl leading-relaxed font-light">
                {destination.tagline}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={`/search?location=${encodeURIComponent(
                    destination.name
                  )}&category=luxury&sort=featured`}
                  className="inline-block"
                >
                  <Button
                    size="lg"
                    className="rounded-full bg-white text-slate-900 hover:bg-white/95 px-8 py-3 font-medium shadow-2xl hover:shadow-3xl transition-all duration-300 group w-full sm:w-auto"
                  >
                    <Play className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                    Explore Exclusive Stays
                  </Button>
                </Link>

                <Dialog
                  open={itineraryModalOpen}
                  onOpenChange={setItineraryModalOpen}
                >
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="lg"
                      className="rounded-full border-2 border-white hover:bg-white/10 px-8 py-3 font-medium backdrop-blur-sm hover:border-white/80 transition-all w-full sm:w-auto"
                    >
                      <Navigation className="w-5 h-5 mr-3" />
                      Customize Itinerary
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                    {/* Mobile header with drag handle */}
                    <div className=" pb-4 sm:hidden ">
                      <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-4 mt-2" />
                      <DialogHeader className="text-left">
                        <DialogTitle className="text-xl">
                          Customize Your {destination.name} Itinerary
                        </DialogTitle>
                      </DialogHeader>
                    </div>

                    {/* Desktop header */}
                    <DialogHeader className="hidden sm:block">
                      <DialogTitle className="text-2xl">
                        Customize Your {destination.name} Itinerary
                      </DialogTitle>
                      <DialogDescription>
                        Let our travel experts create your perfect vacation.
                        We'll handle all the details.
                      </DialogDescription>
                    </DialogHeader>

                    <form
                      onSubmit={handleItinerarySubmit}
                      className="space-y-4 sm:space-y-6 py-2 sm:py-4"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            placeholder="John Smith"
                            value={itineraryData.name}
                            onChange={(e) =>
                              setItineraryData({
                                ...itineraryData,
                                name: e.target.value,
                              })
                            }
                            required
                            className="text-base"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="john@example.com"
                            value={itineraryData.email}
                            onChange={(e) =>
                              setItineraryData({
                                ...itineraryData,
                                email: e.target.value,
                              })
                            }
                            required
                            className="text-base"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          value={itineraryData.phone}
                          onChange={(e) =>
                            setItineraryData({
                              ...itineraryData,
                              phone: e.target.value,
                            })
                          }
                          className="text-base"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="startDate">Travel Dates</Label>
                          <div className="flex flex-row sm:flex-row gap-2">
                            <Input
                              id="startDate"
                              type="date"
                              placeholder="Start date"
                              value={itineraryData.travelDates.start}
                              onChange={(e) =>
                                setItineraryData({
                                  ...itineraryData,
                                  travelDates: {
                                    ...itineraryData.travelDates,
                                    start: e.target.value,
                                  },
                                })
                              }
                              className="text-base"
                            />
                            <Input
                              id="endDate"
                              type="date"
                              placeholder="End date"
                              value={itineraryData.travelDates.end}
                              onChange={(e) =>
                                setItineraryData({
                                  ...itineraryData,
                                  travelDates: {
                                    ...itineraryData.travelDates,
                                    end: e.target.value,
                                  },
                                })
                              }
                              className="text-base"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="travelers">Number of Travelers</Label>
                          <Select
                            value={itineraryData.travelers.toString()}
                            onValueChange={(value) =>
                              setItineraryData({
                                ...itineraryData,
                                travelers: parseInt(value),
                              })
                            }
                          >
                            <SelectTrigger className="text-base">
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent className="max-h-[200px]">
                              {[1, 2, 3, 4, 5, 6, "7+"].map((num) => (
                                <SelectItem key={num} value={num.toString()}>
                                  {num} {num === 1 ? "traveler" : "travelers"}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Travel Style & Budget</Label>
                        <div className="flex flex-wrap gap-2">
                          {[
                            "Budget",
                            "Mid-range",
                            "Luxury",
                            "Ultra-Luxury",
                          ].map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() =>
                                setItineraryData({
                                  ...itineraryData,
                                  budget: option.toLowerCase(),
                                })
                              }
                              className={`px-3 py-2 rounded-full text-sm transition-colors ${
                                itineraryData.budget === option.toLowerCase()
                                  ? "bg-slate-900 text-white"
                                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Interests (Select all that apply)</Label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {interestOptions.map((interest) => (
                            <div
                              key={interest}
                              className="flex items-center space-x-2"
                            >
                              <input
                                type="checkbox"
                                id={`interest-${interest}`}
                                checked={itineraryData.interests.includes(
                                  interest
                                )}
                                onChange={(e) => {
                                  const newInterests = e.target.checked
                                    ? [...itineraryData.interests, interest]
                                    : itineraryData.interests.filter(
                                        (i) => i !== interest
                                      );
                                  setItineraryData({
                                    ...itineraryData,
                                    interests: newInterests,
                                  });
                                }}
                                className="rounded border-slate-300 w-4 h-4"
                              />
                              <label
                                htmlFor={`interest-${interest}`}
                                className="text-sm flex-1"
                              >
                                {interest}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="specialRequests">
                          Special Requests & Preferences
                        </Label>
                        <Textarea
                          id="specialRequests"
                          placeholder="Any dietary restrictions, accessibility needs, special occasions, or specific experiences you're interested in..."
                          rows={3}
                          value={itineraryData.specialRequests}
                          onChange={(e) =>
                            setItineraryData({
                              ...itineraryData,
                              specialRequests: e.target.value,
                            })
                          }
                          className="text-base "
                        />
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-sm text-blue-800 flex items-start gap-2">
                          <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          You'll receive a customized itinerary within 24-48
                          hours. Our travel concierge may call to discuss
                          details.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 bg-background py-3 sm:py-0 sm:static">
                        <Button
                          type="submit"
                          className="flex-1 py-3 text-base bg-linear-to-r from-primary to-accent hover:opacity-90 text-white shadow-luxury cursor-pointer"
                          size="lg"
                        >
                          <Mail className="w-4 h-4 mr-2" />
                          Request Custom Itinerary
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          className="py-3 text-base"
                          size="lg"
                          onClick={() => {
                            alert(
                              "Sample itinerary download feature coming soon!"
                            );
                          }}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Sample Itinerary
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>

               {/* SHARE btn */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-6 right-15 text-white cursor-pointer 
             hover:bg-transparent hover:text-white hover:opacity-100 
             focus:ring-0 active:bg-transparent"
                  onClick={() =>
                    navigator.share?.({
                      title: `Visit ${destination.name}`,
                      text: destination.description,
                      url: window.location.href,
                    })
                  }
                >
                  SHARE
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="relative z-20 -mt-10 mb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="grid 
                    grid-cols-1 
                    min-[345px]:grid-cols-2 
                    md:grid-cols-2 
                    lg:grid-cols-4 
                    gap-4"
          >
            {travelTips.map((tip, index) => (
              <div
                key={index}
                className="bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-2xl hover:shadow-3xl transition-all duration-300 border border-slate-100 hover:-translate-y-1"
              >
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
                    <tip.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {tip.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{tip.details}</p>
                  </div>
                </div>
                <p className="text-lg font-medium text-slate-900">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32 pb-32">
        {/* About Destination */}
        <section>
          <div className="mb-20">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-slate-900 to-transparent"></div>
              <span className="text-sm font-medium text-slate-500 tracking-wider">
                THE DESTINATION
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-light text-slate-900 mb-6 leading-tight">
              Welcome to <span className="font-medium">{destination.name}</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl leading-relaxed">
              {destination.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="mb-12">
                <h3 className="text-2xl font-medium text-slate-900 mb-8">
                  Destination Highlights
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {destination.highlights.map((highlight, index) => (
                    <div
                      key={index}
                      className="group p-6 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all hover:shadow-lg bg-white"
                    >
                      <div className="flex items-start gap-4">
                        <span className="text-3xl">{highlight.icon}</span>
                        <div>
                          <h4 className="font-medium text-slate-900 mb-2">
                            {highlight.title}
                          </h4>
                          <p className="text-slate-600 text-sm">
                            {highlight.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-medium text-slate-900 mb-8">
                  Essential Experiences
                </h3>
                <div className="space-y-6">
                  {destination.mustVisit.map((place, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-6 p-6 rounded-2xl border border-slate-100 bg-white/50 hover:bg-white transition-all"
                    >
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center text-white text-2xl font-medium shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                          <h4 className="text-xl font-medium text-slate-900">
                            {place.name}
                          </h4>
                          <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                            {place.category}
                          </span>
                        </div>
                        <p className="text-slate-600 mb-3">
                          {place.highlights}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Clock className="w-4 h-4" />
                          Best visited: {place.bestTime}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-medium text-slate-900 mb-6">
                  Essential Information
                </h3>
                <div className="space-y-6">
                  {Object.entries(destination.quickFacts).map(
                    ([key, value]) => (
                      <div
                        key={key}
                        className="pb-4 border-b border-slate-100 last:border-0 last:pb-0"
                      >
                        <div className="flex justify-between gap-10  items-center">
                          <span className="text-sm text-slate-500 capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </span>
                          <span className="font-medium text-slate-900">
                            {value as string}
                          </span>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-900 to-slate-800 p-8">
                <h3 className="text-xl font-medium text-white mb-6">
                  Signature Experiences
                </h3>
                <div className="space-y-6">
                  {destination.experiences.slice(0, 3).map((exp, index) => (
                    <div
                      key={index}
                      className="pb-4 border-b border-white/10 last:border-0 last:pb-0"
                    >
                      <h4 className="font-medium text-white mb-2">
                        {exp.title}
                      </h4>
                      <p className="text-sm text-white/70 mb-3">
                        {exp.description}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-white/60">{exp.duration}</span>
                        <span className="font-medium text-white">
                          {exp.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Luxury Stays */}
        <section>
          <div className="mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-slate-900 to-transparent"></div>
              <span className="text-sm font-medium text-slate-500 tracking-wider">
                ACCOMMODATION
              </span>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div>
                <h2 className="text-5xl md:text-6xl font-light text-slate-900 mb-4">
                  Luxury <span className="font-medium">Stays</span>
                </h2>
                <p className="text-xl text-slate-600 max-w-2xl">
                  Handpicked collection of exclusive properties offering
                  unparalleled comfort and service
                </p>
              </div>
              <Link href="/search">
                <Button
                  variant="outline"
                  className="rounded-full border-slate-200 text-slate-700 hover:bg-slate-50 px-8 py-3"
                >
                  View All Properties
                  <ArrowRight className="w-4 h-4 ml-3" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredStays.map((stay) => (
              <StayCard key={stay.id} stay={stay} />
            ))}
          </div>
        </section>

        {/* Activities */}
        <section>
          <div className="mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-slate-900 to-transparent"></div>
              <span className="text-sm font-medium text-slate-500 tracking-wider">
                EXPERIENCES
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-light text-slate-900 mb-6">
              Curated <span className="font-medium">Activities</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl">
              Discover exclusive experiences tailored to elevate your journey
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity, index) => (
              <ActivityCard key={index} activity={activity} />
            ))}
          </div>
        </section>

        {/* Itinerary */}
        <section>
          <div className="mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-slate-900 to-transparent"></div>
              <span className="text-sm font-medium text-slate-500 tracking-wider">
                ITINERARY
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-light text-slate-900 mb-6">
              Suggested <span className="font-medium">Itinerary</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl">
              A thoughtfully crafted 3-day journey showcasing the best of{" "}
              {destination.name}
            </p>
          </div>

          <div className="space-y-8">
            {itinerary.map((item, index) => (
              <ItineraryCard key={item.day} item={item} index={index} />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0">
            <img
              src={destination.heroImage}
              alt={destination.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-r from-slate-900/95 via-slate-900/85 to-slate-900/95" />
          </div>

          <div className="relative p-12 md:p-20 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-light text-white mb-6">
                Experience the Magic of{" "}
                <span className="font-medium">{destination.name}</span>
              </h2>
              <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
                Your journey to this extraordinary destination begins here. Let
                us craft your perfect escape.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link href="/search">
                  <Button
                    size="lg"
                    className="rounded-full bg-white text-slate-900 hover:bg-white/95 px-10 py-6 text-lg font-medium shadow-2xl"
                  >
                    Book Your Stay
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full border-2 border-white text-white hover:bg-white/10 px-10 py-6 text-lg font-medium backdrop-blur-sm"
                >
                  Request Custom Itinerary
                </Button>
              </div>
              <p className="text-sm text-white/60 mt-8">
                All bookings include complimentary concierge service and 24/7
                support
              </p>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
