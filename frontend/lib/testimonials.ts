// lib/testimonials.ts
export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
  stay: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    location: "New York, USA",
    rating: 5,
    comment: "PropertyHub completely transformed our vacation experience. The luxury villa we stayed in exceeded all expectations - every detail was perfect!",
    avatar: "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764514886/girl-4_d7xyyo.jpg",
    stay: "Luxury Beachfront Villa",
    date: "December 2024"
  },
  {
    id: "2",
    name: "Marcus Zach",
    location: "Singapore",
    rating: 5,
    comment: "The attention to detail in every property is remarkable. From booking to checkout, everything was seamless. Can't wait to book our next trip!",
    avatar: "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764516364/istockphoto-805011404-612x612_xzc7ub.jpg",
    stay: "Modern Metropolitan Penthouse",
    date: "November 2024"
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    location: "Madrid, Spain",
    rating: 5,
    comment: "Absolutely stunning properties! The photos don't even do justice to how beautiful our mountain retreat was. Service was impeccable throughout.",
    avatar: "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764515587/istockphoto-1389348844-612x612_ghmou8.jpg",
    stay: "Alpine Chalet Retreat",
    date: "January 2025"
  },
  {
    id: "4",
    name: "James & Olivia Wilson",
    location: "London, UK",
    rating: 5,
    comment: "Our honeymoon was made perfect by PropertyHub. The private pool villa with ocean views was everything we dreamed of and more.",
    avatar: "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764516202/istockphoto-135194732-612x612_weoe3e.jpg",
    stay: "Tropical Paradise Mansion",
    date: "February 2025"
  },
  {
    id: "5",
    name: "Dr. Aisha Patel",
    location: "Dubai, UAE",
    rating: 5,
    comment: "As a frequent traveler, I've used many platforms, but PropertyHub stands out. The quality verification and customer service are exceptional.",
    avatar: "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764515588/istockphoto-523137927-612x612_nspgme.jpg",
    stay: "Desert Oasis Palace",
    date: "March 2025"
  },
  {
    id: "6",
    name: "Thomas Müller",
    location: "Berlin, Germany",
    rating: 5,
    comment: "The smart home features in our Parisian apartment were incredible. PropertyHub truly understands modern luxury and convenience.",
    avatar: "https://res.cloudinary.com/dhlekm5s8/image/upload/v1764515587/man-1_keiccz.jpg",
    stay: "Parisian Luxury Apartment",
    date: "April 2025"
  }
];