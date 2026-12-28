"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MetaTagsProvider } from "@/components/MetaTagsProvider";
import CategorySection from "@/components/CategorySection";

// Curve SVG at top
const TopCurve = () => (
  <svg
    viewBox="0 0 1440 100"
    className="w-full -mb-1"
    preserveAspectRatio="none"
  >
    <path fill="#fff" d="M0,64 C480,0 960,128 1440,64 L1440,0 L0,0 Z"></path>
  </svg>
);

const MenPage = () => {
  return (
    <div className="min-h-screen bg-[#f8f8f6] text-gray-800 font-sans">
      <MetaTagsProvider
        title="Men's Custom Tailoring & Stitching in Noida | SilaiGo"
        description="Custom-stitched menswear tailored to your measurements — shirts, trousers, suits and more. Doorstep pickup & 48-hour delivery in Noida, Gaur City and Vasundhara."
        keywords="Mens tailoring Noida, custom shirts, trouser stitching, men's suits, SilaiGo men"
        canonicalPath="/men"
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#f8f8f6] to-white pb-16">
        <div className="absolute top-0 left-0 w-full">
          <TopCurve />
        </div>

        <div className="container mx-auto px-6 pt-28 md:pt-36 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            Men&apos;s Collection
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Tailored menswear crafted to your exact measurements — clean cuts,
            premium fabrics, and a perfect fit. Book a pickup and we&apos;ll
            handle the rest.
          </p>

          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Button asChild className="rounded-full px-6 py-3 text-base">
              <Link href="/tailoring">
                Start Your Order
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              asChild
              className="rounded-full px-6 py-3 text-base border-gray-300"
            >
              <Link href="/#categories">Women&apos;s Collection</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Men's Categories */}
      <CategorySection
        audience="men"
        sectionId="men-categories"
        title="Shop Men's Styles"
        subtitle="Explore our menswear categories — every piece custom-stitched to your fit."
      />

      {/* Process strip */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-medium mb-10">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Book a Pickup",
                desc: "Schedule a free doorstep pickup or consultation at your convenience.",
              },
              {
                step: "02",
                title: "We Measure & Stitch",
                desc: "Our tailors take precise measurements and stitch your outfit with premium finishing.",
              },
              {
                step: "03",
                title: "Delivered in 48 Hours",
                desc: "Quality-checked and delivered to your doorstep — ready to wear.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 bg-gray-50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-3xl font-serif text-primary mb-3">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MenPage;
