import { Service } from "@/types";

export const services: Service[] = [
  {
    id: "restaurant-site",
    name: "Restaurant Website That Gets You More Orders",
    description:
      "Online menu, order integration, and customer reviews. Help customers find you, see what you serve, and order with confidence.",
    icon: "UtensilsCrossed",
    features: [
      "Beautiful menu showcase",
      "WhatsApp ordering integration",
      "Reservation system",
      "Customer testimonials",
      "Store location & hours",
    ],

    image: "/images/services-restaurant.jpg",
  },
  {
    id: "business-site",
    name: "Business Website That Builds Trust",
    description:
      "Professional online presence with your story, services, and contact options. Let customers know you&apos;re legitimate and easy to reach.",
    icon: "Briefcase",
    features: [
      "Professional design",
      "Service showcase",
      "About your business",
      "Customer testimonials",
      "Easy contact options",
    ],
    image: "/images/services-business.jpg",
  },
  {
    id: "landing-page",
    name: "Landing Page That Converts Visitors Into Customers",
    description:
      "Focused page designed to turn visitors into customers. WhatsApp buttons, clear messaging, and mobile-optimized for maximum impact.",
    icon: "Zap",
    features: [
      "Compelling headline",
      "Clear benefits section",
      "WhatsApp call-to-action",
      "Trust elements",
      "Mobile-optimized design",
    ],
    image: "/images/services-landing.jpg",
  },
  {
    id: "local-package",
    name: "Complete Local Business Package",
    description:
      "Everything you need to succeed online: professional website, WhatsApp integration, support, and training.",
    icon: "MapPin",
    features: [
      "Professional website",
      "WhatsApp integration",
      "24/7 support access",
      "Basic training included",
      "Performance tracking",
    ],
    image: "/images/services-package.jpg",
  },
  {
    id: "ecommerce",
    name: "Online Store for Small Shops",
    description:
      "Sell directly from your website. Product catalog, WhatsApp ordering, and easy payment options.",
    icon: "ShoppingCart",
    features: [
      "Product catalog",
      "WhatsApp ordering",
      "Simple payments",
      "Order management",
      "Customer notifications",
    ],
    image: "/images/services-ecommerce.jpg",
  },
  {
    id: "portfolio",
    name: "Portfolio Website for Service Professionals",
    description:
      "Showcase your work. Perfect for freelancers, photographers, designers, and consultants.",
    icon: "Image",
    features: [
      "Project showcase",
      "Client testimonials",
      "Service descriptions",
      "Contact forms",
      "WhatsApp contact button",
    ],
    image: "/images/services-portfolio.jpg",
  },
];
