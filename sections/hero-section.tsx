"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { MessageCircle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { getWhatsAppLink } from "@/lib/constants";

export function HeroSection() {
  const whatsappLink = getWhatsAppLink();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50 pt-20 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            className="space-y-6"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance"
              variants={fadeInUp}
            >
              Get More Customers With a Modern Website for Your Business
            </motion.h1>

            <motion.p
              className="text-lg text-foreground/70 max-w-lg text-balance"
              variants={fadeInUp}
            >
              Professional websites designed for restaurants, bakeries, salons,
              shops, and local businesses. Go online and start attracting more
              customers today.
            </motion.p>

            {/* Trust Badges */}
            <motion.div className="space-y-3 pt-4" variants={fadeInUp}>
              <div className="flex items-center gap-2 text-sm font-medium">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                <span>Delivered in days, not weeks</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                <span>Mobile-friendly by default</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                <span>WhatsApp support included</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-8"
              variants={fadeInUp}
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  Message on WhatsApp
                </Button>
              </a>
              <Link href="/case-studies">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  View Case Studies
                </Button>
              </Link>
            </motion.div>

            {/* Response Promise */}
            <motion.p
              className="text-sm text-foreground/60 pt-4"
              variants={fadeInUp}
            >
              ✓ Replies within 24 hours | Free consultation
            </motion.p>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            className="relative h-96 sm:h-[500px] rounded-2xl overflow-hidden shadow-xl hidden lg:block"
            variants={fadeInUp}
          >
            <Image
              src="/images/hero-restaurant.jpg"
              alt="Modern restaurant with customers ordering online"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
