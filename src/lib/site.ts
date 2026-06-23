import {
  Activity,
  Award,
  Brain,
  Dumbbell,
  HeartPulse,
  Medal,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

export const siteConfig = {
  name: "Potential of Human",
  founder: "Marc Kleyman",
  email: "marckleyman4@gmail.com",
  phone: "917-854-6266",
  bookingUrl: "https://calendly.com/marckleyman/potential-fitness",
  instagramUrl: "https://instagram.com/potentialofhuman",
  facebookUrl: "https://facebook.com/potentialofhuman",
  linkedinUrl: "https://linkedin.com/company/potential-of-human",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Stories", href: "/success-stories" },
  { label: "Blog", href: "/blog" },
  { label: "Schedule", href: "/schedule" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  {
    title: "Adaptive Personal Training",
    icon: Users,
    description:
      "One-on-one training for people with disabilities, special needs, injuries, neurological conditions, and changing mobility needs.",
    benefits: ["Exercises adapted to your body", "Recovery-focused movement", "Confidence-building coaching"],
    price: "Custom coaching plan",
  },
  {
    title: "Online Adaptive Coaching",
    icon: Activity,
    description:
      "Remote coaching with accessible workouts, check-ins, form review, and clear progress tracking from home or the gym.",
    benefits: ["Home-friendly options", "Video form review", "Messaging support"],
    price: "Monthly package placeholder",
  },
  {
    title: "Recovery Strength Training",
    icon: Dumbbell,
    description:
      "Progressive strength training designed around your ability level, diagnosis, injury history, and day-to-day function.",
    benefits: ["Build usable strength", "Improve daily movement", "Progress at the right pace"],
    price: "Monthly package placeholder",
  },
  {
    title: "Mobility & Flexibility Training",
    icon: Sparkles,
    description:
      "Targeted mobility work to improve joint control, posture, balance, transfers, walking mechanics, and daily comfort.",
    benefits: ["Improved range of motion", "Reduced stiffness", "Better movement confidence"],
    price: "Session package placeholder",
  },
  {
    title: "Health & Body Composition Coaching",
    icon: HeartPulse,
    description:
      "Sustainable coaching for clients who want to lose weight, gain strength, improve energy, or feel better in their body.",
    benefits: ["Habit-based nutrition", "Energy-focused training", "Sustainable routines"],
    price: "Monthly package placeholder",
  },
  {
    title: "Functional Fitness Training",
    icon: Medal,
    description:
      "Practical training for standing, sitting, lifting, carrying, balance, endurance, and the physical tasks of everyday life.",
    benefits: ["Better stamina", "Improved coordination", "More independence"],
    price: "Functional plan placeholder",
  },
  {
    title: "Chair-Based & Low-Impact Training",
    icon: Award,
    description:
      "Accessible workouts for wheelchair users, limited mobility clients, beginners, and anyone needing lower-impact options.",
    benefits: ["Seated strength options", "Low-impact conditioning", "Core and posture work"],
    price: "Adaptive package placeholder",
  },
  {
    title: "Wellness Coaching",
    icon: Brain,
    description:
      "Support for sleep, stress, motivation, routines, and the mental side of recovery and long-term health.",
    benefits: ["Goal clarity", "Lifestyle systems", "Mindset coaching"],
    price: "Custom support plan",
  },
];

export const audiences = [
  "People with disabilities",
  "People with special needs",
  "People recovering from injuries",
  "Neurological conditions",
  "Wheelchair users and limited mobility clients",
  "Beginners who need a safe starting point",
  "Adults rebuilding strength and stamina",
  "People who want better quality of life",
];

export const testimonials = [
  {
    name: "Adaptive coaching client",
    goal: "More independence",
    quote:
      "The program helped me build strength in a way that respected my disability. I feel more capable in daily life.",
    rating: 5,
  },
  {
    name: "Recovery client",
    goal: "Rebuild after injury",
    quote:
      "Marc made training feel possible again. The plan was clear, safe, and built around what I could actually do.",
    rating: 5,
  },
  {
    name: "Limited mobility client",
    goal: "Better strength and stamina",
    quote:
      "The sessions helped me move more, get stronger, and stay consistent without feeling overwhelmed.",
    rating: 5,
  },
];

export const blogPosts = [
  {
    title: "How Adaptive Training Meets You Where You Are",
    category: "Adaptive Fitness",
    excerpt:
      "A practical look at modifying exercises for disability, injury history, mobility level, and recovery goals.",
    date: "June 12, 2026",
  },
  {
    title: "Starting Exercise With a Disability or Injury",
    category: "Strength",
    excerpt:
      "Simple principles for starting safely, tracking progress, and making home or gym training feel less overwhelming.",
    date: "May 28, 2026",
  },
  {
    title: "Mobility Work That Carries Over to Daily Life",
    category: "Mobility",
    excerpt:
      "Why mobility is more than stretching and how to use it for better control, transfers, balance, and confidence.",
    date: "May 10, 2026",
  },
  {
    title: "Nutrition Habits That Support Recovery",
    category: "Nutrition",
    excerpt:
      "A sustainable approach to protein, hydration, energy, and consistency while rebuilding health.",
    date: "April 22, 2026",
  },
];

export const featureCards = [
  {
    title: "Adapted to your body and ability level",
    text: "Every plan accounts for disability, diagnosis, injury history, mobility, energy, equipment, and daily life.",
    icon: Target,
  },
  {
    title: "Accessible training with real progress",
    text: "Adaptive does not mean watered down. It means smart modifications, clear coaching, and goals that matter.",
    icon: ShieldCheck,
  },
  {
    title: "Recovery, strength, and confidence together",
    text: "Training is built to improve strength, mobility, stamina, confidence, independence, and quality of life.",
    icon: Brain,
  },
];
