"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { services } from "@/data/services";
import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { getWhatsAppLink } from "@/lib/constants";

const iconMap: { [key: string]: any } = {
  UtensilsCrossed: Icons.UtensilsCrossed,
  Briefcase: Icons.Briefcase,
  Zap: Icons.Zap,
  MapPin: Icons.MapPin,
  ShoppingCart: Icons.ShoppingCart,
  Image: Icons.Image,
};

export function ServicesSection() {
  const whatsappLink = getWhatsAppLink();

  return (
    <section className="py-16 sm:py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Services Tailored to Your Business
          </h2>
          <p className="text-lg text-foreground/70">
            From simple websites to complete online solutions, we have a service
            package that fits your needs.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon];

            return (
              <motion.div key={service.id} variants={fadeInUp}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
                  {/* Service Image */}
                  <div className="relative h-40 bg-muted overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    {/* Icon */}
                    <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                      {Icon && <Icon className="h-6 w-6 text-blue-600" />}
                    </div>

                    {/* Content */}
                    <h3 className="font-bold text-lg mb-2">{service.name}</h3>
                    <p className="text-foreground/70 text-sm mb-4 flex-grow">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6 text-sm">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-green-600 font-bold">✓</span>
                          <span className="text-foreground/70">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto"
                    >
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                        Get Started
                      </Button>
                    </a>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Learn More */}
        <div className="text-center mt-12">
          <Link href="/services">
            <Button variant="outline" size="lg">
              View Detailed Service Info
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
