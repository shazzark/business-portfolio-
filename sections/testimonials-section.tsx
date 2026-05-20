"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  const featured = testimonials.slice(0, 3);

  return (
    <section className="py-16 sm:py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Loved by Local Business Owners
          </h2>
          <p className="text-lg text-foreground/70">
            Real feedback from real business owners who grew their business with
            a professional website.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((testimonial, idx) => (
            <Card key={idx} className="overflow-hidden flex flex-col">
              {/* Portrait Image */}
              <div className="relative h-48 bg-muted overflow-hidden">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-foreground/80 mb-4 flex-grow">
                  {testimonial.quote}
                </blockquote>

                {/* Author */}
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-foreground/60">
                    {testimonial.business}
                  </p>
                  <p className="text-xs text-foreground/60">
                    {testimonial.type}
                  </p>
                  {testimonial.location && (
                    <p className="text-xs text-foreground/60">
                      {testimonial.location}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
