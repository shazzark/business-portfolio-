import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ContactSection } from "@/sections/contact-section";

export const metadata = {
  title: "Contact | Dozie Builds",
  description:
    "Get in touch to discuss your website. I respond within 24 hours via WhatsApp, email, or phone.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-gradient-to-br from-blue-50 to-green-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Let&apos;s Talk About Your Website
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Ready to get started? Message me via WhatsApp for the fastest
              response.
            </p>
          </div>
        </section>

        {/* Contact Form Section */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
