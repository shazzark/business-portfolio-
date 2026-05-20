"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { caseStudies } from "@/data/case-studies";
import { TrendingUp, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function CaseStudiesSection() {
  // Show 3 featured case studies
  const featured = caseStudies.slice(0, 3);

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Real Results From Local Businesses Like Yours
          </h2>
          <p className="text-lg text-foreground/70">
            See how websites have helped businesses get more customers, increase
            sales, and grow their online presence.
          </p>
        </div>

        {/* Case Studies Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {featured.map((study) => (
            <motion.div key={study.id} variants={fadeInUp}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                {/* Case Study Image */}
                <div className="relative h-40 bg-muted overflow-hidden">
                  <Image
                    src={study.image}
                    alt={study.business}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2">{study.business}</h3>

                  {/* Problem */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-foreground/60 mb-1">
                      PROBLEM
                    </p>
                    <p className="text-sm text-foreground/80">
                      {study.problem}
                    </p>
                  </div>

                  {/* Outcome */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-green-600 mb-1">
                      RESULT
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {study.outcome}
                    </p>
                  </div>

                  {/* CTA */}
                  <a
                    href={study.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" className="w-full group">
                      View Demo
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* More Case Studies CTA */}
        <div className="text-center">
          <Link href="/case-studies">
            <Button size="lg" variant="outline">
              View All 10+ Case Studies
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
