export interface ProductCategory {
  _id: string;
  title: string;
  slug: string;
  description: string;
}

export interface ProductFeature {
  title: string;
  description: string;
}

export interface ProductSpec {
  key: string;
  value: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: { current: string };
  category: { _id: string; title: string; slug: string };
  brand: string;
  shortDescription: string;
  overview: string;
  benefits: string[];
  features: ProductFeature[];
  technicalSpecs: ProductSpec[];
  usageInstructions: string[];
  faqs: ProductFAQ[];
  isAvailableForRent: boolean;
  inStock: boolean;
  images: string[];
}

export const mockCategories: ProductCategory[] = [
  { _id: "c1", title: "CPAP & BiPAP Devices", slug: "cpap-machines", description: "Advanced sleep apnea therapy devices." },
  { _id: "c2", title: "Oxygen Concentrators", slug: "oxygen-concentrators", description: "Reliable oxygen therapy at home." },
  { _id: "c3", title: "Hospital Beds", slug: "hospital-beds", description: "Electric and manual patient beds." },
  { _id: "c4", title: "Orthopaedic Supports", slug: "orthopaedic-supports", description: "Braces, collars, and supports." },
  { _id: "c5", title: "Mobility Aids", slug: "wheelchairs", description: "Wheelchairs, walkers, and walking sticks." },
];

export const mockProducts: Product[] = [
  {
    _id: "p1",
    name: "ResMed AirSense 11 AutoSet",
    slug: { current: "resmed-airsense-11" },
    category: { _id: "c1", title: "CPAP & BiPAP Devices", slug: "cpap-machines" },
    brand: "ResMed",
    shortDescription: "Premium auto-adjusting CPAP machine with integrated heated humidifier and advanced digital health technology.",
    overview: "The ResMed AirSense 11 AutoSet is the newest generation of CPAP technology, designed to make starting sleep apnea therapy easier and more comfortable. It combines an auto-adjusting algorithm, built-in heated humidifier (ClimateControl), and an easy-to-use color touchscreen. Tri-4G connectivity ensures remote monitoring and support.",
    benefits: [
      "Auto-adjusting pressure ensures optimal therapy overnight",
      "Integrated ClimateControl provides consistent humidification",
      "Personal Therapy Assistant via myAir app",
      "Easy-to-use color touchscreen"
    ],
    features: [
      { title: "Advanced Event Detection", description: "Differentiates between obstructive and central apneas." },
      { title: "SmartStart & SmartStop", description: "Therapy begins as soon as you breathe into your mask and stops when you take it off." },
      { title: "Over-the-Air Updates", description: "Tri-4G cellular connectivity allows for seamless software updates and data transfer." }
    ],
    technicalSpecs: [
      { key: "Dimensions", value: "3.72\" H x 10.21\" W x 5.45\" D" },
      { key: "Weight", value: "2.49 lbs" },
      { key: "Noise Level", value: "27 dBA" },
      { key: "Pressure Range", value: "4 to 20 cm H2O" },
      { key: "Power Supply", value: "65W adapter" }
    ],
    usageInstructions: [
      "Place the device on a stable, level surface.",
      "Connect the power cord into the rear of the device.",
      "Connect the air tubing firmly to the air outlet.",
      "Fill the water tub with distilled water up to the maximum water level mark.",
      "Fit your mask and press the Start button or simply breathe in."
    ],
    faqs: [
      { question: "How often should I clean the water tub?", answer: "The water tub should be washed daily in warm water using a mild detergent, rinsed thoroughly, and allowed to dry out of direct sunlight." },
      { question: "Does this machine include a heated tube?", answer: "Yes, it is compatible with the ClimateLineAir 11 heated tubing." }
    ],
    isAvailableForRent: true,
    inStock: true,
    images: [
      "https://dummyimage.com/600x400/ffffff/0f172a.jpg&text=ResMed+AirSense+11+Front",
      "https://dummyimage.com/600x400/ffffff/0f172a.jpg&text=ResMed+AirSense+11+Side",
      "https://dummyimage.com/600x400/ffffff/0f172a.jpg&text=AirSense+11+Humidifier"
    ]
  },
  {
    _id: "p2",
    name: "Philips Respironics EverFlo 5L",
    slug: { current: "philips-everflo-5l" },
    category: { _id: "c2", title: "Oxygen Concentrators", slug: "oxygen-concentrators" },
    brand: "Philips",
    shortDescription: "Ultra-quiet, lightweight 5-liter stationary oxygen concentrator for continuous home therapy.",
    overview: "Until now, oxygen concentrators have been very similar - heavy, bulky, noisy, or requiring frequent maintenance. EverFlo from Philips Respironics is a unique stationary concentrator that delivers what homecare providers want and patients deserve.",
    benefits: [
      "Lightweight for easy transport (31 lbs)",
      "Compact design looks less like a medical machine",
      "Low maintenance with only two filters",
      "Lower power consumption"
    ],
    features: [
      { title: "Quiet Operation", description: "Significantly quieter than its predecessors." },
      { title: "OPI Option", description: "Oxygen Percentage Indicator ultrasonically measures oxygen output." },
      { title: "Recessed Flow Meter", description: "Reduces the risk of accidental breakage." }
    ],
    technicalSpecs: [
      { key: "Flow Rate", value: "0.5 to 5 Liters Per Minute" },
      { key: "Oxygen Purity", value: "93% (+/- 3%)" },
      { key: "Weight", value: "31 lbs (14 kg)" },
      { key: "Dimensions", value: "22.8\" H x 15\" W x 9.5\" D" },
      { key: "Sound Level", value: "45 dBA" }
    ],
    usageInstructions: [
      "Position the concentrator at least 6 to 12 inches away from walls or curtains.",
      "Plug into a grounded electrical outlet.",
      "Connect the humidifier bottle if prescribed.",
      "Turn on the power switch.",
      "Adjust the flow meter to the prescribed rate."
    ],
    faqs: [
      { question: "Can I use an extension cord?", answer: "No, extension cords are not recommended as they can cause voltage drops." },
      { question: "How often should filters be changed?", answer: "The micro disk filter and intake filter should be checked during routine maintenance by your provider." }
    ],
    isAvailableForRent: true,
    inStock: true,
    images: [
      "https://dummyimage.com/800x600/f8fafc/0f172a.png&text=Philips+EverFlo+5L+Oxygen",
      "https://dummyimage.com/800x600/f8fafc/0f172a.png&text=Oxygen+Concentrator+Side"
    ]
  },
  {
    _id: "p3",
    name: "Karma Ryder 1 Standard Wheelchair",
    slug: { current: "karma-ryder-1" },
    category: { _id: "c5", title: "Mobility Aids", slug: "wheelchairs" },
    brand: "Karma",
    shortDescription: "Durable, foldable steel wheelchair with comfortable seating and attendant brakes.",
    overview: "The Karma Ryder 1 is a classic standard wheelchair offering unmatched durability and comfort. Featuring a robust steel frame and comfortable upholstery, it's ideal for hospitals and home use alike.",
    benefits: [
      "Foldable design for easy transport in cars",
      "Attendant brakes for enhanced safety",
      "Solid tires require zero maintenance",
      "Washable upholstery"
    ],
    features: [
      { title: "Fixed Armrests & Footrests", description: "Sturdy and provides excellent support." },
      { title: "Steel Frame", description: "High-tensile steel for maximum weight bearing." },
      { title: "Pocket", description: "Convenient rear pocket for storing documents or medical records." }
    ],
    technicalSpecs: [
      { key: "Seat Width", value: "18 inches" },
      { key: "Max Weight Capacity", value: "100 kg" },
      { key: "Wheelchair Weight", value: "18 kg" },
      { key: "Frame Material", value: "Steel" },
      { key: "Tire Type", value: "Solid PU" }
    ],
    usageInstructions: [
      "Unfold the wheelchair by pressing down on the seat rails.",
      "Ensure brakes are engaged before patient transfer.",
      "Place feet securely on the footplates.",
      "To fold, lift the seat upholstery upwards from the center."
    ],
    faqs: [
      { question: "Is this suitable for outdoor use?", answer: "Yes, the solid tires make it suitable for indoor and moderate outdoor use." }
    ],
    isAvailableForRent: true,
    inStock: true,
    images: [
      "https://dummyimage.com/800x600/f8fafc/0f172a.png&text=Karma+Ryder+1+Wheelchair",
      "https://dummyimage.com/800x600/f8fafc/0f172a.png&text=Folded+Wheelchair+View"
    ]
  }
];

export async function getProducts(): Promise<Product[]> {
  return mockProducts;
}

export async function getProduct(slug: string): Promise<Product | null> {
  return mockProducts.find((p) => p.slug.current === slug) || null;
}

export async function getCategories(): Promise<ProductCategory[]> {
  return mockCategories;
}

export async function getCategoryBySlug(slug: string): Promise<ProductCategory | null> {
  return mockCategories.find((c) => c.slug === slug) || null;
}
