"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { MessageCircle, Mail, Clock } from "lucide-react";
import { getWhatsAppLink, CONTACT_EMAIL } from "@/lib/constants";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    businessType: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const whatsappLink = getWhatsAppLink();

  const businessTypes = [
    "Restaurant",
    "Bakery",
    "Salon/Spa",
    "Shop",
    "Service Business",
    "Other",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Integrate with backend/email service
    console.log("[v0] Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", businessType: "", message: "" });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <section className="py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
              <svg
                className="h-8 w-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
            <p className="text-foreground/70 mb-6">
              I&apos;ve received your message. Check WhatsApp for the fastest
              response!
            </p>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Button className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Continue on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 sm:py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-lg text-foreground/70">
            Ready to talk about your website? Message me via WhatsApp or fill
            out the form below.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact Methods */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold mb-6">Quick Contact</h3>

            {/* WhatsApp */}
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer block">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">WhatsApp</h4>
                    <p className="text-sm text-foreground/70">
                      Message me directly for the fastest response
                    </p>
                  </div>
                </div>
              </Card>
            </a>

            {/* Email */}
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer block">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Email</h4>
                    <p className="text-sm text-foreground/70">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </div>
              </Card>
            </a>

            {/* Response Time */}
            <Card className="p-6 bg-blue-50 border-blue-200">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Response Time</h4>
                  <p className="text-sm text-foreground/70">
                    Replies within 24 hours, typically much faster
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Inquiry Form</h3>
            <Card className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Your Name *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>

                {/* Business Type */}
                <div>
                  <label
                    htmlFor="businessType"
                    className="block text-sm font-medium mb-2"
                  >
                    Business Type *
                  </label>
                  <select
                    id="businessType"
                    value={formData.businessType}
                    onChange={(e) =>
                      setFormData({ ...formData, businessType: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
                    required
                  >
                    <option value="">Select your business type</option>
                    {businessTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    id="message"
                    placeholder="What would you like your website to do?"
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
                    required
                  ></textarea>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Send Inquiry
                </Button>

                <p className="text-xs text-foreground/60 text-center">
                  We&apos;ll reply via WhatsApp for faster communication
                </p>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
