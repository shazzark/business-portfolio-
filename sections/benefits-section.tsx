"use client";

import Image from "next/image";
import {
  Clock,
  Zap,
  MessageCircle,
  Users,
  Smartphone,
  CheckCircle,
} from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Delivered in Days",
    description:
      "Not weeks. Get your website live and start attracting customers quickly.",
  },
  {
    icon: CheckCircle,
    title: "No Technical Knowledge Needed",
    description: "We handle everything. You focus on growing your business.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Support Always Available",
    description:
      "Easy customer contact. Never miss a potential customer again.",
  },
  {
    icon: Users,
    title: "Trusted by 30+ Local Businesses",
    description:
      "Join restaurants, bakeries, salons, and shops already growing online.",
  },
  {
    icon: Smartphone,
    title: "Mobile-Friendly by Default",
    description:
      "Perfect on phones and tablets. Your customers shop on mobile.",
  },
  {
    icon: Zap,
    title: "Replies Within 24 Hours",
    description:
      "Quick support when you need it. Your success is our priority.",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-16 sm:py-24 bg-background relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/benefits-busy.jpg"
          alt="Busy successful business"
          fill
          className="object-cover opacity-10"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Why Choose Us?
          </h2>
          <p className="text-lg text-foreground/70">
            Simple, fast, and focused on growing your business online.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div key={idx} className="flex gap-4">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-bold text-lg mb-1">{benefit.title}</h3>
                  <p className="text-foreground/70">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
