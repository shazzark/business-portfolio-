import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { services } from "@/data/services";
import * as Icons from "lucide-react";
import { getWhatsAppLink } from "@/lib/constants";
import { MessageCircle } from "lucide-react";

const iconMap: { [key: string]: any } = {
  UtensilsCrossed: Icons.UtensilsCrossed,
  Briefcase: Icons.Briefcase,
  Zap: Icons.Zap,
  MapPin: Icons.MapPin,
  ShoppingCart: Icons.ShoppingCart,
  Image: Icons.Image,
};

export const metadata = {
  title: "Services | Dozie Builds",
  description:
    "Professional website services for restaurants, bakeries, salons, and small businesses. Built by Dozie to help you get more customers online.",
};

export default function ServicesPage() {
  const whatsappLink = getWhatsAppLink();

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-gradient-to-br from-blue-50 to-green-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Our Services
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Complete solutions designed to help your business grow online.
              Choose the package that fits your needs.
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {services.map((service) => {
                const Icon = iconMap[service.icon];
                return (
                  <Card key={service.id} className="overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-0 lg:gap-6">
                      {/* Image */}
                      <div className="relative h-48 lg:h-auto lg:col-span-1 bg-muted overflow-hidden">
                        <Image
                          // src={
                          //   service.id === "1"
                          //     ? "/images/services-phone.jpg"
                          //     : service.id === "2"
                          //       ? "/images/whatsapp-ordering.jpg"
                          //       : "/images/services-phone.jpg"
                          // }
                          src={service.image}
                          alt={service.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="p-6 sm:p-8 lg:col-span-3 flex flex-col">
                        {/* Icon & Title */}
                        <div className="mb-4">
                          <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mb-3">
                            {Icon && <Icon className="h-6 w-6 text-blue-600" />}
                          </div>
                          <h3 className="font-bold text-lg">{service.name}</h3>
                        </div>

                        {/* Description & Features */}
                        <div>
                          <p className="text-foreground/70 mb-4">
                            {service.description}
                          </p>
                          <div>
                            <p className="text-xs font-semibold text-foreground/60 mb-3 uppercase">
                              What&apos;s Included
                            </p>
                            <ul className="space-y-2">
                              {service.features.map((feature, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 text-sm"
                                >
                                  <span className="text-green-600 font-bold flex-shrink-0">
                                    ✓
                                  </span>
                                  <span className="text-foreground/70">
                                    {feature}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* CTA */}
                        <div className="flex flex-col justify-between mt-4 lg:mt-0 lg:pl-4 border-t lg:border-t-0 lg:border-l pt-4 lg:pt-0 lg:pl-6">
                          <div>
                            <p className="text-xs text-foreground/60 mb-4">
                              Ready to get started?
                            </p>
                          </div>
                          <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2">
                              <MessageCircle className="h-4 w-4" />
                              Inquire Now
                            </Button>
                          </a>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ-style Section */}
        <section className="py-16 sm:py-24 bg-muted/50">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Common Questions
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-bold mb-2">
                  How long does it take to build my website?
                </h3>
                <p className="text-foreground/70">
                  Most websites are completed and live within 3-5 days. We work
                  fast without compromising quality.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">
                  Do I need to provide content?
                </h3>
                <p className="text-foreground/70">
                  We can work with what you have or help you create content.
                  Either way, we&apos;ll guide you through the process.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">
                  What if I need to make changes after launch?
                </h3>
                <p className="text-foreground/70">
                  We&apos;re here to support you. Simple updates are included,
                  and we&apos;re always available via WhatsApp.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">
                  Do you offer hosting and domain?
                </h3>
                <p className="text-foreground/70">
                  Yes, all our packages include hosting and domain registration.
                  Everything is handled for you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 sm:py-24 bg-blue-600 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Let&apos;s Find the Right Service for Your Business
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              Not sure which option is best? Message us and we&apos;ll help you
              choose.
            </p>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 flex items-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                Chat with Us on WhatsApp
              </Button>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
