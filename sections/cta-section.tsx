"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/lib/constants";

export function CTASection() {
  const whatsappLink = getWhatsAppLink();

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-blue-600 to-green-600 text-white relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/sales-growth.jpg"
          alt="Business growth and success"
          fill
          className="object-cover opacity-20"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
          Ready to Get More Customers Online?
        </h2>

        <p className="text-lg sm:text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
          Limited monthly client slots available. Contact us today to get
          started with your professional website.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-white text-blue-600 hover:bg-blue-50 font-bold flex items-center justify-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              Message on WhatsApp
            </Button>
          </a>
          <Link href="/contact">
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-white text-blue-600 hover:bg-blue-700"
            >
              Fill Out Quick Form
            </Button>
          </Link>
        </div>

        {/* Bottom Text */}
        <p className="text-sm text-blue-100 mt-8">
          ✓ Replies within 24 hours | Free consultation | No commitment
        </p>
      </div>
    </section>
  );
}
