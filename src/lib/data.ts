import { PROJECT_IMAGES } from "./images";
import { CONTACT } from "./contact";

const location = "Jala Hobli, Bengaluru North, Karnataka";

export const properties = [
  {
    id: 1,
    title: "3 BHK — Size 1",
    location,
    beds: 3,
    baths: 2,
    sqft: 1670,
    type: "Apartment",
    image: PROJECT_IMAGES.bedroom,
    featured: true,
    features: ["1670 Sq.ft", "Premium Interiors", "Balcony View"],
  },
  {
    id: 2,
    title: "3 BHK — Size 2",
    location,
    beds: 3,
    baths: 3,
    sqft: 1785,
    type: "Apartment",
    image: PROJECT_IMAGES.balconySunset,
    featured: true,
    features: ["1785 Sq.ft", "Spacious Layout", "Club Access"],
  },
  {
    id: 3,
    title: "4 BHK",
    location,
    beds: 4,
    baths: 3,
    sqft: 2168,
    type: "Apartment",
    image: PROJECT_IMAGES.swimmingPool,
    featured: true,
    features: ["2168 Sq.ft", "Pool Access", "Family Friendly"],
  },
];

export const categories = [
  {
    id: "apartments",
    title: "Apartments",
    count: 3,
    image: PROJECT_IMAGES.bedroom,
    description: "3 BHK and 4 BHK layouts with modern finishes",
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
    count: 25,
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
    location: "Bagalur, Jala Hobli, Bengaluru North, Karnataka",
    status: "Under Construction",
    units: 3,
    image: PROJECT_IMAGES.heroEntrance,
    completion: "2026",
  },
];

export const whyChooseUs = [
  {
    icon: "shield",
    title: "Trusted Community",
    description: "A premium gated community in Jala Hobli, Bengaluru North with 24/7 security.",
  },
  {
    icon: "gem",
    title: "Premium Amenities",
    description: "Clubhouse, swimming pool, sports courts, and landscaped open spaces.",
  },
  {
    icon: "globe",
    title: "Prime Location",
    description: "Well-connected address in North Bengaluru, Karnataka with strong growth potential.",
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
];

export const faqs = [
  {
    question: "Where is Shriram Sahaana located?",
    answer: `Shriram Sahaana is located at ${CONTACT.address}`,
  },
  {
    question: "What amenities are available in the community?",
    answer:
      "Residents will enjoy a clubhouse, swimming pool, sports courts, landscaped gardens, secure gated entry, and premium common areas.",
  },
  {
    question: "Is the property ready to move in?",
    answer:
      "Shriram Sahaana is currently under construction. Phase-wise development is underway with expected delivery in Q1 2029. Site visits are available for interested buyers.",
  },
  {
    question: "What apartment layouts are available?",
    answer:
      "Three layouts are available: 3 BHK Size 1 (1670 sq.ft), 3 BHK Size 2 (1785 sq.ft), and 4 BHK (2168 sq.ft).",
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
  {
    id: 1,
    name: "Shriram Sahaana, Karnataka",
    lat: 13.0697,
    lng: 77.6219,
    properties: 3,
  },
];

export const timeline = [
  {
    id: "2024-phase1",
    year: "2024",
    title: "Phase 1 Launch",
    description: "First phase of Shriram Sahaana launched at Jala Hobli, Bengaluru North.",
  },
  {
    id: "2025-phase2",
    year: "2025",
    title: "Phase 2 Launch",
    description: "Second phase launched with expanded towers and amenity development.",
  },
  {
    id: "2026-phase3",
    year: "2026",
    title: "Final Phase Launch",
    description: "Final phase launched with premium 3 BHK and 4 BHK layout options.",
  },
  {
    id: "2026-towers",
    year: "2026",
    title: "Tower 1 & 2 Completed",
    description: "Construction of Tower 1 and Tower 2 completed with ongoing interior work.",
  },
  {
    id: "2029-delivery",
    year: "2029",
    title: "Q1 Delivery",
    description: "Expected first-quarter handover for early booking customers.",
  },
];

export const stats = [
  { label: "Amenity Spaces", value: 25, suffix: "+" },
  { label: "Sq.ft. Living Space", value: 2168, suffix: "+" },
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
