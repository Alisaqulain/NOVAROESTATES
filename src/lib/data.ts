import { PROJECT_IMAGES } from "./images";
import { CONTACT } from "./contact";

const location = CONTACT.shortLocation;

export const properties = [
  {
    id: 1,
    title: "3 BHK — Layout 1",
    location,
    beds: 3,
    baths: 3,
    sqft: 1670,
    type: "Apartment",
    image: PROJECT_IMAGES.image1,
    featured: true,
    features: ["1670 Sq.ft", "Balcony View"],
  },
  {
    id: 2,
    title: "3 BHK — Layout 2",
    location,
    beds: 3,
    baths: 3,
    sqft: 1785,
    type: "Apartment",
    image: PROJECT_IMAGES.image2,
    featured: true,
    features: ["1785 Sq.ft", "Spacious Layout"],
  },
  {
    id: 3,
    title: "4 BHK",
    location,
    beds: 4,
    baths: 4,
    sqft: 2168,
    type: "Apartment",
    image: PROJECT_IMAGES.swimmingPool,
    featured: true,
    features: ["2168 Sq.ft", "Spacious Layout"],
  },
];

export const categories = [
  {
    id: "apartments",
    title: "Apartments",
    count: 3,
    countLabel: "Layouts",
    image: PROJECT_IMAGES.image1,
    description: "3 BHK and 4 BHK layouts with modern finishes",
  },
  {
    id: "lifestyle",
    title: "Lifestyle",
    image: PROJECT_IMAGES.image2,
    simple: true,
  },
  {
    id: "community",
    title: "Community",
    image: PROJECT_IMAGES.image1,
    description: "Gated entrance with premium landscaping and security",
  },
];

export const projects = [
  {
    id: 1,
    name: "Assetz Sora & Saki",
    location: CONTACT.address,
    status: "Under Construction",
    units: 3,
    image: PROJECT_IMAGES.image1,
    completion: "2029",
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
    question: "Where is Assetz Sora & Saki located?",
    answer:
      "Assetz Sora & Saki is located in the KIADB Aerospace Park, Bagalur (Gummanahalli), Jala Hobli, Bengaluru North — just off BK Halli Road / New Airport Road (NH 104). It's approximately 15 minutes from Kempegowda International Airport and well-connected to Yelahanka, Thanisandra, Hebbal, Bhartiya City, and Manyata Tech Park.",
  },
  {
    question: "What apartment configurations are available?",
    answer:
      "The project offers premium 3 BHK and 4 BHK high-rise apartments. The 3 BHK is available in two layout sizes, and the 4 BHK is the flagship residence. There are no 1 or 2 BHK units — the community is designed exclusively for larger, spacious homes.",
  },
  {
    question: "What are the apartment sizes?",
    answer:
      "The 3 BHK homes are approximately 1,670 and 1,785 sq.ft, and the 4 BHK is approximately 2,168 sq.ft. Every home is designed with large balconies and generous living spaces. Enquire for the detailed floor plans of the layout you're interested in.",
  },
  {
    question: "What is the price of apartments at Assetz Sora & Saki?",
    answer: `Homes start from approximately ₹2.04 Cr* for the 3 BHK. Pricing varies by configuration, floor, and view, and is revised periodically — WhatsApp us at ${CONTACT.phoneDisplay} or submit an enquiry for the current price sheet. (*Indicative starting price.)`,
  },
  {
    question: "Who is the developer?",
    answer:
      "Assetz Sora & Saki is developed by Assetz Property Group, one of Bangalore's most reputed real estate developers. Novaro is an authorised sales partner for the project — we guide you through home selection, site visits, pricing, and booking, from your first enquiry right up to handover.",
  },
  {
    question: "Is the property ready to move in?",
    answer:
      "No — Assetz Sora & Saki is currently under construction. Possession is expected in 2029 (Q1 2029 for early-booking customers). Booking now lets you enter at today's price, ahead of completion.",
  },
  {
    question: "When is possession / handover?",
    answer:
      "Handover is expected in 2029, with Q1 2029 delivery planned for early-booking customers. Our team assists with the entire handover process when the time comes.",
  },
  {
    question: "What amenities does the community offer?",
    answer:
      "The project features 74% open, landscaped green space, a clubhouse of nearly 25,000 sq.ft, a swimming pool, sports courts, a gymnasium, children's play areas, and 30+ lifestyle amenities in total — along with 24/7 security. It's designed for uber-luxury living with room to breathe.",
  },
  {
    question: "Is the project RERA approved?",
    answer:
      "Yes. Assetz Sora & Saki is RERA registered — RERA No. PRM/KA/RERA/1251/309/PR/060324/006692.",
  },
  {
    question: "How is the connectivity from the project?",
    answer:
      "The location sits inside the fast-growing KIADB Aerospace Park corridor — about 15 minutes from the international airport, with easy access to major tech hubs, reputed schools, hospitals, and upcoming retail and hospitality developments. It's one of North Bangalore's most rapidly developing addresses.",
  },
  {
    question: "Is Assetz Sora & Saki a good investment?",
    answer:
      "North Bangalore's airport corridor has seen strong, steady growth, and many buyers here choose to enter early — before completion — to make the most of the appreciation window. Property values can move with the market, so we don't promise guaranteed returns, but the location fundamentals, developer reputation, and rental support option make it a compelling long-term choice.",
  },
  {
    question: "Do you offer rental support?",
    answer:
      "Yes — rental support is available for investor buyers, so your home can generate income rather than sitting idle. Ask our team for the details.",
  },
  {
    question: "Do you assist with home loans and documentation?",
    answer:
      "Yes. Novaro assists with home-loan guidance, documentation, and the full booking-to-handover process, so you have a single point of contact throughout your purchase.",
  },
  {
    question: "How can I schedule a site visit?",
    answer: `Simply WhatsApp us "VISIT" at ${CONTACT.phoneDisplay} or call ${CONTACT.phoneDisplay}, and we'll arrange a guided site visit at a time that suits you. You'll see the location, understand the layouts, and get all your questions answered in person.`,
  },
];

export const mapLocations = [
  {
    id: 1,
    name: "Assetz Sora & Saki, Karnataka",
    lat: 13.0697,
    lng: 77.6219,
    properties: 3,
  },
];

export const timeline = [
  {
    id: "2022-launch",
    year: "2022",
    title: "Project Launch",
    description: "Assetz Sora & Saki launched at KIADB Aerospace Park, Jala Hobli, Bengaluru North, Karnataka.",
  },
  {
    id: "2024-phase1",
    year: "2024",
    title: "Phase I",
    description: "First phase of development commenced.",
  },
  {
    id: "2025-phase2",
    year: "2025",
    title: "Phase II",
    description: "Second phase launched with expanded towers and amenities.",
  },
  {
    id: "2026-phase3",
    year: "2026",
    title: "Phase III",
    description: "Tower 1 completed and Tower 2 construction underway.",
  },
  {
    id: "2029-delivery",
    year: "2029",
    title: "Q1 Delivery",
    description: "Expected first-quarter handover for early booking customers.",
  },
];

export const stats = [
  { label: "Lifestyle Amenities", value: 30, suffix: "+" },
  { label: "Sq.ft. Living Space", value: 2168, suffix: "+" },
];

export const galleryImages = [
  { src: PROJECT_IMAGES.image1, alt: "Assetz Sora & Saki residential towers" },
  { src: PROJECT_IMAGES.image2, alt: "Assetz Sora & Saki commercial and lifestyle spaces" },
  { src: PROJECT_IMAGES.clubAmphitheater, alt: "Club amphitheater and community space" },
  { src: PROJECT_IMAGES.swimmingPool, alt: "Swimming pool with tower views" },
  { src: PROJECT_IMAGES.sportsField, alt: "Outdoor sports and recreation area" },
  { src: PROJECT_IMAGES.aerialAmenities, alt: "Aerial view of community amenities" },
  { src: PROJECT_IMAGES.towersStreet, alt: "Residential towers street view" },
  { src: PROJECT_IMAGES.clubPlaza, alt: "Club plaza and landscaped seating" },
];
