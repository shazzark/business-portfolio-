export interface CaseStudy {
  id: string;
  business: string;
  type:
    | "restaurant"
    | "bakery"
    | "salon"
    | "shop"
    | "service"
    | "real-estate"
    | "travel"
    | "entertainment"
    | "ecommerce";
  problem: string;
  solution: string;
  outcome: string;
  image: string;
  demoUrl: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
  image: string;
}

export interface Testimonial {
  name: string;
  business: string;
  type: string;
  quote: string;
  rating: number;
  location?: string;
  image: string;
}

export interface ContactFormData {
  name: string;
  businessType: string;
  message: string;
}
