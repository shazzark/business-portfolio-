"use client";

import { MessageCircle, Users, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: MessageCircle,
    title: "Contact Me",
    description:
      "Send a quick message via WhatsApp or contact form. Tell me about your business.",
  },
  {
    number: "2",
    icon: Users,
    title: "I Learn Your Goals",
    description:
      "15-minute call to understand what you need and how I can help your business grow.",
  },
  {
    number: "3",
    icon: CheckCircle,
    title: "Your Website Is Ready",
    description:
      "I build and deliver your website in 3-5 days. Ready to start attracting more customers.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Simple, Fast Process
          </h2>
          <p className="text-lg text-foreground/70">
            From inquiry to launch in just 5 days. No complicated meetings. No
            technical jargon.
          </p>
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connection line (hidden on mobile) */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-green-200 to-blue-200"></div>

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative">
                {/* Number Circle */}
                <div className="flex justify-center mb-6">
                  <div className="relative z-10 h-16 w-16 rounded-full bg-white border-4 border-blue-600 flex items-center justify-center">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-foreground/70 text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <div className="mt-12 text-center p-6 bg-white rounded-xl shadow-sm border border-border">
          <p className="text-lg font-semibold mb-2">
            ✓ No contracts. No long-term commitments.
          </p>
          <p className="text-foreground/70">
            Just fast, professional service to help your business grow.
          </p>
        </div>
      </div>
    </section>
  );
}
