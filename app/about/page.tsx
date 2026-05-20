import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, Users, Zap, Heart } from "lucide-react";
import { getWhatsAppLink } from "@/lib/constants";

export const metadata = {
  title: "About Dozie Builds | Web Designer for Local Businesses",
  description:
    "I help local businesses get more customers online with professional, fast, affordable websites. Personalized service from a web designer who cares about your growth.",
};

export default function AboutPage() {
  const whatsappLink = getWhatsAppLink();

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-50 to-green-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Hi, I&apos;m Dozie
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              I help local businesses get more customers online with
              professional, affordable websites.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-foreground/80">
                I started this journey because I saw a problem: local business
                owners—the people who run restaurants, bakeries, salons, and
                shops—were losing customers to competitors who had an online
                presence. Many wanted a website but felt overwhelmed by high
                costs, technical jargon, and long wait times.
              </p>

              <p className="text-foreground/80">
                So I decided to solve that. I created a service focused on
                delivering professional, affordable websites in days—not weeks.
                No unnecessary complexity. No "developer speak." Just fast,
                results-driven web solutions that help businesses attract more
                customers online.
              </p>

              <p className="text-foreground/80">
                Over the years, I&apos;ve helped 30+ local businesses go online
                and grow. Whether it&apos;s a restaurant getting more orders, a
                bakery showcasing products, or a salon booking more
                appointments—the results are always the same: happier business
                owners and more customers.
              </p>

              <p className="text-foreground/80">
                Today, my focus remains the same: help your business succeed
                online. Fast, affordable, and on your terms.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 sm:py-24 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-12 text-center">How I Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6 text-center">
                <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-bold mb-2">Fast Delivery</h3>
                <p className="text-sm text-foreground/70">
                  Websites in 3-5 days. I respect your time and want you online
                  fast.
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-bold mb-2">Business-Focused</h3>
                <p className="text-sm text-foreground/70">
                  Your growth is my success. I measure results, not complexity.
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-bold mb-2">Simple & Clear</h3>
                <p className="text-sm text-foreground/70">
                  No jargon, no unnecessary complexity. Just straightforward
                  solutions.
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="font-bold mb-2">Always Available</h3>
                <p className="text-sm text-foreground/70">
                  I&apos;m here when you need me. WhatsApp, email,
                  call&mdash;however works best.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Work With Me */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Why Work With Me?
            </h2>
            <div className="space-y-4">
              {[
                "Proven experience helping local businesses grow",
                "30+ successful websites delivered",
                "Fast turnaround without cutting corners",
                "Affordable pricing for small businesses",
                "24/7 WhatsApp support",
                "No long contracts or hidden fees",
                "Focus on results, not technical complexity",
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-foreground/80">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-24 bg-blue-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Let&apos;s Build Your Website
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Ready to get more customers online? Let&apos;s start with a
              conversation about your business.
            </p>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Start the Conversation
              </Button>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
