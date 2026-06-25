export interface MockCategory {
  id: string;
  name: string;
  emoji: string;
  slug: string;
}

export interface MockCity {
  name: string;
  country: string;
  venue_count: number;
  image_url: string;
}

export const mockCategories: MockCategory[] = [
  { id: "1", name: "Conference Rooms", emoji: "🏢", slug: "conference" },
  { id: "2", name: "Wedding Venues",   emoji: "💍", slug: "wedding" },
  { id: "3", name: "Outdoor Spaces",   emoji: "🌿", slug: "outdoor" },
  { id: "4", name: "Photo Studios",    emoji: "📸", slug: "studio" },
  { id: "5", name: "Auditoriums",      emoji: "🎭", slug: "auditorium" },
  { id: "6", name: "Rooftop Venues",   emoji: "🌆", slug: "rooftop" },
  { id: "7", name: "Private Dining",   emoji: "🍽️", slug: "dining" },
  { id: "8", name: "Co-working",       emoji: "💻", slug: "coworking" },
  { id: "9", name: "Training Rooms",   emoji: "📚", slug: "training" },
  { id: "10", name: "Event Halls",     emoji: "🎪", slug: "event-hall" },
];

export const mockCities: MockCity[] = [
  {
    name: "Accra",
    country: "Ghana",
    venue_count: 142,
    image_url:
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    name: "Lagos",
    country: "Nigeria",
    venue_count: 218,
    image_url:
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    name: "Nairobi",
    country: "Kenya",
    venue_count: 97,
    image_url:
      "https://images.unsplash.com/photo-1575994532959-cabe60e3a50d?auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    name: "Cape Town",
    country: "South Africa",
    venue_count: 183,
    image_url:
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    name: "Abidjan",
    country: "Côte d'Ivoire",
    venue_count: 64,
    image_url:
      "https://images.unsplash.com/photo-1502680390469-be75c86b66b2?auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    name: "Kumasi",
    country: "Ghana",
    venue_count: 58,
    image_url:
      "https://images.unsplash.com/photo-1590389101765-7bece4c0e1b8?auto=format&fit=crop&w=600&h=400&q=80",
  },
];
