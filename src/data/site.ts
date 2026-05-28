import {
  Activity,
  Dumbbell,
  Flame,
  HeartPulse,
  MessageCircle,
  Phone,
  ShieldCheck,
  Target,
  Users,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Plan = {
  name: string;
  duration: string;
  price: string;
  note: string;
  features: string[];
  popular?: boolean;
};

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  layout: "portrait" | "landscape" | "wide" | "feature";
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export type Branch = {
  name: string;
  address: string[];
  mapUrl: string;
  directionsUrl: string;
};

export const brand = {
  name: "Youngster Fitness Hub",
  shortName: "YFH",
  phones: ["+91 8087820050", "+91 8788675195"],
  whatsapp:
    "https://wa.me/918087820050?text=Hi%20Youngster%20Fitness%20Hub%2C%20I%20want%20to%20join%20the%20gym.",
  email: "rishabmishra054@gmail.com"
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Branches", href: "#branches" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" }
];

export const heroStats = [
  { label: "Members Trained", value: 2500, suffix: "+" },
  { label: "Transformation Programs", value: 12, suffix: "+" },
  { label: "Expert Coaching", value: 6, suffix: " days/wk" }
];

export const heroImages = {
  background: "/photos/709078396_1005815559049770_8227182095680324557_n.jpg",
  showcase: "/photos/707414656_4526949604240490_6429363256958151503_n.jpg",
  reel: [
    "/photos/707393115_1343311321014598_7783963304845391546_n.jpg",
    "/photos/706296859_1460828762392016_2959710711090945230_n.jpg",
    "/photos/706689795_1425657629577421_3326368831145105557_n.jpg"
  ]
};

export const aboutImages = [
  "/photos/706088416_2224857015007963_1027182145512507621_n.jpg",
  "/photos/706456862_1020322407635243_6292062398504624279_n.jpg",
  "/photos/707267599_990968533745113_2047573538750517399_n.jpg"
];

export const services: Service[] = [
  {
    title: "Strength Training",
    description:
      "Progressive lifting zones, coach-led form checks, and serious equipment for measurable strength.",
    icon: Dumbbell
  },
  {
    title: "Crossfit",
    description:
      "High-intensity conditioning blocks built for endurance, stamina, agility, and mental grit.",
    icon: Zap
  },
  {
    title: "Cardio",
    description:
      "Premium cardio routines that improve heart health, burn calories, and keep energy high.",
    icon: HeartPulse
  },
  {
    title: "Personal Training",
    description:
      "One-on-one programming with accountability, nutrition guidance, and precise progression.",
    icon: Users
  },
  {
    title: "Fat Loss",
    description:
      "Smart training splits, habit coaching, and metabolic conditioning for lasting transformation.",
    icon: Flame
  },
  {
    title: "Muscle Building",
    description:
      "Hypertrophy-focused sessions, volume tracking, and recovery-minded coaching for real growth.",
    icon: Activity
  }
];

export const gymPlans: Plan[] = [
  {
    name: "Only Gym",
    duration: "1 Month",
    price: "\u20B9700",
    note: "Flexible start",
    features: ["Strength floor access", "Locker room access", "Basic workout guidance"]
  },
  {
    name: "Only Gym",
    duration: "3 Months",
    price: "\u20B91800",
    note: "Consistency block",
    features: ["Strength floor access", "Progress check-ins", "Beginner routine support"]
  },
  {
    name: "Only Gym",
    duration: "6 Months",
    price: "\u20B93000",
    note: "Transformation pace",
    features: ["Strength floor access", "Routine upgrades", "Body composition tracking"]
  },
  {
    name: "Only Gym",
    duration: "1 Year",
    price: "\u20B94000",
    note: "Best annual value",
    features: ["Full-year access", "Priority onboarding", "Progress review sessions"]
  }
];

export const comboPlans: Plan[] = [
  {
    name: "Gym + Crossfit + Cardio",
    duration: "1 Month",
    price: "\u20B91000",
    note: "Complete access",
    features: ["Gym floor access", "Crossfit sessions", "Cardio zone access"]
  },
  {
    name: "Gym + Crossfit + Cardio",
    duration: "3 Months",
    price: "\u20B92500",
    note: "Momentum plan",
    features: ["All training zones", "Weekly programming", "Performance tracking"]
  },
  {
    name: "Gym + Crossfit + Cardio",
    duration: "6 Months",
    price: "\u20B93500",
    note: "Serious results",
    features: ["All training zones", "Conditioning circuits", "Coach-led form reviews"]
  },
  {
    name: "Gym + Crossfit + Cardio",
    duration: "1 Year",
    price: "\u20B95000",
    note: "Most popular",
    popular: true,
    features: ["Unlimited access", "Priority coaching", "Annual transformation roadmap"]
  }
];

export const extraServices = [
  { title: "Personal Training", price: "\u20B94000/month", icon: Target },
  { title: "Steam", price: "\u20B9200", icon: ShieldCheck },
  { title: "Body Massage", price: "\u20B9800", icon: Flame }
];

export const galleryImages: GalleryImage[] = [
  {
    src: "/photos/709078396_1005815559049770_8227182095680324557_n.jpg",
    alt: "Youngster Fitness Hub premium main floor",
    caption: "Main strength floor energy",
    layout: "feature"
  },
  {
    src: "/photos/707872587_2178208296270680_7645092064344284753_n.jpg",
    alt: "Members training in strength zone",
    caption: "Focused strength sessions",
    layout: "portrait"
  },
  {
    src: "/photos/707414656_4526949604240490_6429363256958151503_n.jpg",
    alt: "Gym equipment and training setup",
    caption: "Premium machine layout",
    layout: "landscape"
  },
  {
    src: "/photos/707393115_1343311321014598_7783963304845391546_n.jpg",
    alt: "Athletic training atmosphere at Youngster Fitness Hub",
    caption: "Conditioning and focus",
    layout: "portrait"
  },
  {
    src: "/photos/707267599_990968533745113_2047573538750517399_n.jpg",
    alt: "Gym interior with modern training space",
    caption: "Built for progression",
    layout: "wide"
  },
  {
    src: "/photos/706689795_1425657629577421_3326368831145105557_n.jpg",
    alt: "Crossfit and cardio activity zone",
    caption: "Cardio and crossfit drive",
    layout: "landscape"
  },
  {
    src: "/photos/706456862_1020322407635243_6292062398504624279_n.jpg",
    alt: "Members in active workout session",
    caption: "Daily training consistency",
    layout: "portrait"
  },
  {
    src: "/photos/706296859_1460828762392016_2959710711090945230_n.jpg",
    alt: "Athlete-focused workout environment",
    caption: "Transformation in motion",
    layout: "portrait"
  },
  {
    src: "/photos/706088416_2224857015007963_1027182145512507621_n.jpg",
    alt: "Premium gym view with detailed training areas",
    caption: "High-end gym aesthetics",
    layout: "landscape"
  },
  {
    src: "/photos/706088416_1326833729401183_8404590617747004275_n.jpg",
    alt: "Immersive cinematic training floor",
    caption: "Signature Youngster atmosphere",
    layout: "wide"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Amit Patil",
    role: "Fat loss transformation",
    quote:
      "The coaching feels personal, the workouts are structured, and the energy in the gym makes you show up even on tired days.",
    rating: 5
  },
  {
    name: "Riya More",
    role: "Strength training member",
    quote:
      "I joined for basic fitness and ended up getting stronger every month. The trainers correct form and push at the right time.",
    rating: 5
  },
  {
    name: "Sahil Jadhav",
    role: "Crossfit and cardio",
    quote:
      "The crossfit sessions are intense but addictive. I feel faster, leaner, and far more confident than when I started.",
    rating: 5
  }
];

export const branches: Branch[] = [
  {
    name: "Youngster Fitness Hub - Chandansar Branch",
    address: [
      "101 1st Floor Govind Apartment",
      "Near Tandool Bazar",
      "Chandansar, Virar East",
      "Tal Vasai, Dist Palghar"
    ],
    mapUrl:
      "https://www.google.com/maps?q=Youngster%20Fitness%20Hub%20Chandansar%20Virar%20East%20Palghar&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Youngster%20Fitness%20Hub%20Chandansar%20Virar%20East%20Palghar"
  },
  {
    name: "Youngster Fitness Hub - Gaskopri Branch",
    address: ["101 1st Floor Parth Plaza", "Gaskopri Naka", "Narayan Nagar, Gaskopri"],
    mapUrl:
      "https://www.google.com/maps?q=Youngster%20Fitness%20Hub%20Gaskopri%20Naka%20Narayan%20Nagar%20Gaskopri&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Youngster%20Fitness%20Hub%20Gaskopri%20Naka%20Narayan%20Nagar%20Gaskopri"
  }
];

export const socialLinks = [
  { label: "WhatsApp", href: brand.whatsapp, icon: MessageCircle }
];

export const phoneLinks = brand.phones.map((phone) => ({
  label: phone,
  href: `tel:${phone.replace(/\s/g, "")}`,
  icon: Phone
}));
