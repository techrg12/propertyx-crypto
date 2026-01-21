export interface Property {
  id: string;
  title: string;
  location: string;
  image: string;
  crypto: string;
  cryptoPrice: number;
  estimatedFiatValue: number;
  description: string;
}

export const mockProperties: Property[] = [
  {
    id: "prop-001",
    title: "Luxury Penthouse in Manhattan",
    location: "New York, NY, USA",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    crypto: "BTC",
    cryptoPrice: 12.5,
    estimatedFiatValue: 4500000,
    description: "Stunning 3,500 sq ft penthouse with panoramic city views, private terrace, and premium finishes. Located in the heart of Manhattan with world-class amenities including concierge, fitness center, and rooftop pool."
  },
  {
    id: "prop-002",
    title: "Modern Beachfront Villa",
    location: "Miami Beach, FL, USA",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    crypto: "ETH",
    cryptoPrice: 185.3,
    estimatedFiatValue: 3200000,
    description: "Contemporary 4-bedroom villa with direct beach access, infinity pool, and smart home technology. Features include a private dock, outdoor kitchen, and stunning ocean views from every room."
  },
  {
    id: "prop-003",
    title: "Historic Brownstone Townhouse",
    location: "Brooklyn, NY, USA",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
    crypto: "BTC",
    cryptoPrice: 8.2,
    estimatedFiatValue: 2950000,
    description: "Beautifully restored 19th-century brownstone with original architectural details, 4 bedrooms, 3.5 baths, and a private garden. Located in a prime Brooklyn neighborhood with excellent schools and transportation."
  },
  {
    id: "prop-004",
    title: "Mountain Retreat Cabin",
    location: "Aspen, CO, USA",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    crypto: "ETH",
    cryptoPrice: 95.7,
    estimatedFiatValue: 1650000,
    description: "Rustic yet modern 3-bedroom cabin nestled in the mountains with breathtaking views, hot tub, and wood-burning fireplace. Perfect for year-round living or as a vacation rental property."
  },
  {
    id: "prop-005",
    title: "Downtown Loft Apartment",
    location: "San Francisco, CA, USA",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
    crypto: "BTC",
    cryptoPrice: 6.8,
    estimatedFiatValue: 2450000,
    description: "Converted warehouse loft with 20-foot ceilings, exposed brick, and large industrial windows. Open floor plan with modern kitchen, 2 bedrooms, and located in the vibrant SoMa district."
  },
  {
    id: "prop-006",
    title: "Suburban Family Home",
    location: "Austin, TX, USA",
    image: "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?w=800",
    crypto: "ETH",
    cryptoPrice: 72.4,
    estimatedFiatValue: 1250000,
    description: "Spacious 5-bedroom family home with large backyard, pool, and modern open-concept design. Located in a top-rated school district with easy access to downtown Austin and tech hubs."
  },
  {
    id: "prop-007",
    title: "Luxury Condo with Harbor Views",
    location: "Boston, MA, USA",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800",
    crypto: "BTC",
    cryptoPrice: 5.5,
    estimatedFiatValue: 1980000,
    description: "Premium 2-bedroom condominium with floor-to-ceiling windows overlooking the harbor. Building amenities include 24/7 concierge, fitness center, and private parking. Walkable to downtown and waterfront."
  },
  {
    id: "prop-008",
    title: "Desert Modern Home",
    location: "Scottsdale, AZ, USA",
    image: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800",
    crypto: "ETH",
    cryptoPrice: 58.2,
    estimatedFiatValue: 1005000,
    description: "Stunning mid-century modern home with desert landscaping, saltwater pool, and mountain views. Features 3 bedrooms, 2.5 baths, and an open-air courtyard perfect for entertaining."
  },
  {
    id: "prop-009",
    title: "Waterfront Estate",
    location: "Seattle, WA, USA",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
    crypto: "BTC",
    cryptoPrice: 9.1,
    estimatedFiatValue: 3280000,
    description: "Magnificent 5-bedroom waterfront estate with private dock, boathouse, and expansive deck. Features include a wine cellar, home theater, and professionally landscaped grounds with Puget Sound views."
  },
  {
    id: "prop-010",
    title: "Urban Studio Apartment",
    location: "Portland, OR, USA",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
    crypto: "ETH",
    cryptoPrice: 28.5,
    estimatedFiatValue: 495000,
    description: "Chic studio apartment in a converted historic building with high ceilings, large windows, and modern amenities. Perfect for professionals, located in the trendy Pearl District with walkability score of 98."
  }
];
