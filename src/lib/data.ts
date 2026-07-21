import { PROJECT_IMAGES } from "./images";

export const properties = [
  {
    id: 1,
    title: "E703 Shriram Sahaana",
    location: "Nagenahalli Gate, Doddaballapur Road, Bangalore",
    price: 8500000,
    beds: 3,
    baths: 2,
    sqft: 1450,
    type: "Apartment",
    image: PROJECT_IMAGES.bedroom,
    featured: true,
    features: ["Premium Interiors", "Balcony View", "Ready to Move"],
  },
  {
    id: 2,
    title: "Clubhouse Residence",
    location: "Shriram Sahaana, Bangalore",
    price: 9200000,
    beds: 3,
    baths: 3,
    sqft: 1680,
    type: "Apartment",
    image: PROJECT_IMAGES.balconySunset,
    featured: true,
    features: ["Sunset Balcony", "Club Access", "Landscaped Views"],
  },
  {
    id: 3,
    title: "Tower View Home",
    location: "Suryawamshi Layout, Bangalore",
    price: 7800000,
    beds: 2,
    baths: 2,
    sqft: 1250,
    type: "Apartment",
    image: PROJECT_IMAGES.towersStreet,
    featured: true,
    features: ["Tower View", "Modern Design", "Secure Community"],
  },
  {
    id: 4,
    title: "Poolside Living",
    location: "Shriram Sahaana, Bangalore",
    price: 10500000,
    beds: 4,
    baths: 3,
    sqft: 2100,
    type: "Apartment",
    image: PROJECT_IMAGES.swimmingPool,
    featured: true,
    features: ["Pool Access", "Premium Amenities", "Family Friendly"],
  },
];

export const categories = [
  {
    id: "apartments",
    title: "Apartments",
    count: 48,
    image: PROJECT_IMAGES.bedroom,
    description: "Spacious homes with modern finishes and natural light",
  },
  {
    id: "clubhouse",
    title: "Clubhouse",
    count: 1,
    image: PROJECT_IMAGES.clubAmphitheater,
    description: "Community club with amphitheater and social spaces",
  },
  {
    id: "amenities",
    title: "Amenities",
    count: 12,
    image: PROJECT_IMAGES.aerialAmenities,
    description: "Sports courts, pool, and landscaped outdoor areas",
  },
  {
    id: "lifestyle",
    title: "Lifestyle",
    count: 6,
    image: PROJECT_IMAGES.balconySunset,
    description: "Balconies and terraces designed for everyday comfort",
  },
  {
    id: "community",
    title: "Community",
    count: 1,
    image: PROJECT_IMAGES.heroEntrance,
    description: "Gated entrance with premium landscaping and security",
  },
];

export const projects = [
  {
    id: 1,
    name: "Shriram Sahaana",
    location: "Nagenahalli Gate, Doddaballapur Road, Bangalore",
    status: "Ready to Move",
    units: 1,
    image: PROJECT_IMAGES.heroEntrance,
    completion: "2025",
  },
  {
    id: 2,
    name: "The Club",
    location: "Shriram Sahaana, Bangalore",
    status: "Available",
    units: 1,
    image: PROJECT_IMAGES.clubPlaza,
    completion: "2025",
  },
  {
    id: 3,
    name: "Sports & Recreation",
    location: "Shriram Sahaana, Bangalore",
    status: "Available",
    units: 4,
    image: PROJECT_IMAGES.sportsField,
    completion: "2025",
  },
  {
    id: 4,
    name: "Swimming Pool",
    location: "Shriram Sahaana, Bangalore",
    status: "Available",
    units: 1,
    image: PROJECT_IMAGES.swimmingPool,
    completion: "2025",
  },
];

export const whyChooseUs = [
  {
    icon: "shield",
    title: "Trusted Community",
    description: "A well-established gated community on Doddaballapur Road with 24/7 security.",
  },
  {
    icon: "gem",
    title: "Premium Amenities",
    description: "Clubhouse, swimming pool, sports courts, and landscaped open spaces.",
  },
  {
    icon: "globe",
    title: "Prime Location",
    description: "Convenient access from Nagenahalli Gate with strong connectivity across North Bangalore.",
  },
  {
    icon: "headphones",
    title: "Personal Assistance",
    description: "Direct support for site visits, documentation, and handover coordination.",
  },
  {
    icon: "trending",
    title: "Investment Value",
    description: "Located in a growing corridor with steady demand for quality residential homes.",
  },
  {
    icon: "key",
    title: "Ready to Move",
    description: "Move into a completed home at E703 with modern interiors and community living.",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Resident, Shriram Sahaana",
    role: "Apartment Owner",
    quote: "The community is peaceful, well-maintained, and the amenities make everyday living comfortable for the whole family.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    rating: 5,
  },
  {
    id: 2,
    name: "Home Buyer",
    role: "North Bangalore",
    quote: "The location near Doddaballapur Road is convenient, and the clubhouse and sports facilities are a big plus.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    rating: 5,
  },
  {
    id: 3,
    name: "Investor",
    role: "Bangalore",
    quote: "Shriram Sahaana offers a strong combination of lifestyle amenities and long-term residential value.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    rating: 5,
  },
];

export const awards = [
  { year: "2024", title: "Premium Community Living", org: "Bangalore Residential Awards" },
  { year: "2023", title: "Best Amenity Design", org: "Urban Living Summit" },
  { year: "2022", title: "Customer Satisfaction", org: "Realty Excellence Forum" },
  { year: "2021", title: "Green Landscape Award", org: "Indian Realty Forum" },
  { year: "2020", title: "Trusted Developer Project", org: "Karnataka Property Awards" },
];

export const faqs = [
  {
    question: "Where is Shriram Sahaana located?",
    answer: "Shriram Sahaana is located at E703, Suryawamshi Layout, Nagenahalli Gate, Doddaballapur Road, Bangalore 560064.",
  },
  {
    question: "What amenities are available in the community?",
    answer: "Residents enjoy a clubhouse, swimming pool, sports courts, landscaped gardens, secure gated entry, and premium common areas.",
  },
  {
    question: "Is the property ready to move in?",
    answer: "Yes. E703 Shriram Sahaana is available for immediate occupancy with modern interiors and full access to community amenities.",
  },
  {
    question: "How can I schedule a site visit?",
    answer: "Call +91 95912 84431, email Vedanthram20@gmail.com, or use the contact form on this website to book a visit.",
  },
  {
    question: "Do you assist with documentation and handover?",
    answer: "Yes. We provide end-to-end support for property viewing, paperwork, and a smooth handover process.",
  },
];

export const mapLocations = [
  { id: 1, name: "Nagenahalli Gate", lat: 13.0833, lng: 77.6167, properties: 1 },
  { id: 2, name: "Doddaballapur Road", lat: 13.075, lng: 77.59, properties: 1 },
  { id: 3, name: "Suryawamshi Layout", lat: 13.08, lng: 77.605, properties: 1 },
  { id: 4, name: "North Bangalore", lat: 13.07, lng: 77.58, properties: 1 },
  { id: 5, name: "Yelahanka", lat: 13.1007, lng: 77.5963, properties: 1 },
];

export const timeline = [
  { year: "2018", title: "Project Launch", description: "Shriram Sahaana launched as a premium residential community in North Bangalore." },
  { year: "2020", title: "Amenities Completed", description: "Clubhouse, pool, and sports facilities opened for residents." },
  { year: "2022", title: "Community Growth", description: "Landscaping and common areas fully developed for family living." },
  { year: "2024", title: "Ready Homes", description: "Multiple towers completed with modern apartment layouts and finishes." },
  { year: "2025", title: "E703 Available", description: "Premium apartment at E703 now open for viewing and immediate move-in." },
];

export const stats = [
  { label: "Homes Available", value: 1, suffix: "" },
  { label: "Amenity Spaces", value: 12, suffix: "+" },
  { label: "Years Established", value: 7, suffix: "+" },
  { label: "Sq.ft. Living Space", value: 1450, suffix: "+" },
];

export const galleryImages = [
  { src: PROJECT_IMAGES.heroEntrance, alt: "Shriram Sahaana gated entrance" },
  { src: PROJECT_IMAGES.clubAmphitheater, alt: "The Club amphitheater and community space" },
  { src: PROJECT_IMAGES.balconySunset, alt: "Balcony with sunset city view" },
  { src: PROJECT_IMAGES.bedroom, alt: "Modern bedroom interior" },
  { src: PROJECT_IMAGES.lobby, alt: "Premium lobby and reception area" },
  { src: PROJECT_IMAGES.swimmingPool, alt: "Swimming pool with tower views" },
  { src: PROJECT_IMAGES.sportsField, alt: "Outdoor sports and recreation area" },
  { src: PROJECT_IMAGES.aerialAmenities, alt: "Aerial view of community amenities" },
  { src: PROJECT_IMAGES.towersStreet, alt: "Residential towers street view" },
  { src: PROJECT_IMAGES.commercialDusk, alt: "Commercial and lifestyle spaces at dusk" },
  { src: PROJECT_IMAGES.clubPlaza, alt: "Club plaza and landscaped seating" },
  { src: PROJECT_IMAGES.promoFlyer, alt: "Shriram Sahaana project overview" },
];
