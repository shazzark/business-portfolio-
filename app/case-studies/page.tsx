import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { caseStudies } from "@/data/case-studies";
import { TrendingUp, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Case Studies | Dozie Builds",
  description:
    "See how restaurants, bakeries, salons, and small shops grew their business with professional websites built by Dozie.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-gradient-to-br from-blue-50 to-green-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Case Studies
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Real results from businesses just like yours. See the problems
              they faced, solutions we provided, and the outcomes they achieved.
            </p>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {caseStudies.map((study) => (
                <Card
                  key={study.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  {/* Case Study Image */}
                  <div className="relative h-48 bg-muted overflow-hidden">
                    <Image
                      src={study.image}
                      alt={study.business}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-bold text-lg mb-4">{study.business}</h3>

                    {/* Problem */}
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-foreground/60 mb-2 uppercase">
                        Problem
                      </p>
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        {study.problem}
                      </p>
                    </div>

                    {/* Solution */}
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-foreground/60 mb-2 uppercase">
                        Solution
                      </p>
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        {study.solution}
                      </p>
                    </div>

                    {/* Outcome */}
                    <div className="mb-6 p-3 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-xs font-semibold text-green-700 mb-1 uppercase">
                        Outcome
                      </p>
                      <p className="text-sm font-semibold text-green-900">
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
                        View Website Demo
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-24 bg-blue-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Be Our Next Success Story?
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss how a professional website can help grow your
              business.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Get Started Today
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
