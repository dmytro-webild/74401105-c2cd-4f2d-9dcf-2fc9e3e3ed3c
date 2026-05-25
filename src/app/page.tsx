"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="glass-depth"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "The World",
          id: "world",
        },
        {
          name: "Experiences",
          id: "experiences",
        },
        {
          name: "Membership",
          id: "membership",
        },
        {
          name: "Partners",
          id: "partners",
        },
      ]}
      brandName="Adari.Privé"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "radial-gradient",
      }}
      title="Not for everyone. Precisely for you."
      description="Adari.Privé — Global Private Society. The privilege of everything."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/black-marble-background-with-copper-lining_53876-104397.jpg",
          imageAlt: "Hero luxury 1",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/dark-blue-ocean-wave-watercolor-graphic_53876-105294.jpg",
          imageAlt: "Hero luxury 2",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/warm-gold-abstract-swirl-background_84443-94374.jpg",
          imageAlt: "Hero luxury 3",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/golden-particle-dust-powder-sparkle-explosion-background_1017-41841.jpg",
          imageAlt: "Hero luxury 4",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/lights-background_24972-1416.jpg",
          imageAlt: "Hero luxury 5",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/diagonal-light-rays-dark-abstract-background_84443-83997.jpg",
          imageAlt: "Hero luxury 6",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-luxury-blur-dark-grey-black-gradient-used-as-background-studio-wall-display-your-products_1258-67184.jpg",
          imageAlt: "Hero luxury 1",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/golden-glitter-powder-dust-bursting-background-illustration_1017-42071.jpg",
          imageAlt: "Hero luxury 2",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/shimmering-particle-dust-sparkles-golden-background-illustration_1017-42061.jpg",
          imageAlt: "Hero luxury 3",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-background-with-glowing-abstract-neon-light-patterns_181624-26502.jpg",
          imageAlt: "Hero luxury 4",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-luxury-gradient-blue-background-smooth-dark-blue-with-black-vignette-studio-banner_1258-72285.jpg",
          imageAlt: "Hero luxury 5",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/golden-reflections-background_1017-2654.jpg",
          imageAlt: "Hero luxury 6",
        },
      ]}
      buttons={[
        {
          text: "Request an Introduction",
          href: "#contact",
        },
        {
          text: "For Business",
          href: "#partners",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/good-looking-african-man-sitting-stairs-looking-tired-guy-jacket-posing-steps_197531-22073.jpg",
          alt: "Member A",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pretty-young-woman-with-wet-hair-posing-studio-wearing-black-oversize-blazer-shiny-necklace_343596-7120.jpg",
          alt: "Member B",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-shot-handsome-unshaven-male-with-blue-eyes-fuzzy-beard-mustache-relaxing-indoors-sitting-isolated-stylish-armchair-people-style-interior-design-furniture-concept_343059-1663.jpg",
          alt: "Member C",
        },
        {
          src: "http://img.b2bpic.net/free-photo/serious-young-lady-designer-sitting-office-night_171337-15592.jpg",
          alt: "Member D",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-young-business-woman_158595-4750.jpg",
          alt: "Member E",
        },
      ]}
      avatarText="Join our 500+ global members"
      marqueeItems={[
        {
          type: "text",
          text: "DISCRETION",
        },
        {
          type: "text",
          text: "EXCLUSIVITY",
        },
        {
          type: "text",
          text: "PRECISION",
        },
        {
          type: "text",
          text: "INTELLIGENCE",
        },
        {
          type: "text",
          text: "PRIVILEGE",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="There are institutions built to manage wealth. Adari.Privé was built to manage the life that wealth enables."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Journey",
          description: "Global private aviation and luxury travel logistics.",
          imageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-oasis-logo-template_23-2149414511.jpg",
          imageAlt: "Journey pillar",
        },
        {
          title: "Horizon",
          description: "Marine adventures and exclusive yacht charters.",
          imageSrc: "http://img.b2bpic.net/free-vector/gradient-beach-logo-template_23-2149402962.jpg",
          imageAlt: "Horizon pillar",
        },
        {
          title: "Shield",
          description: "Discrete protection and cybersecurity services.",
          imageSrc: "http://img.b2bpic.net/free-photo/lock-sign-front-side-with-white-background_187299-39895.jpg",
          imageAlt: "Shield pillar",
        },
        {
          title: "Signature",
          description: "Bespoke fashion and curated lifestyle atelier.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-abstract-creative-sphere_23-2150885497.jpg",
          imageAlt: "Signature pillar",
        },
        {
          title: "Longevity",
          description: "World-class health and wellness optimization.",
          imageSrc: "http://img.b2bpic.net/free-photo/medical-background_93675-129984.jpg",
          imageAlt: "Longevity pillar",
        },
        {
          title: "Adari Lens",
          description: "Intelligence, insights, and global network access.",
          imageSrc: "http://img.b2bpic.net/free-vector/initial-letter-q-modern-lens-camera-logo-ideas-inspiration-logo-design-template-vector-illustration-isolated-white-background_384344-2060.jpg",
          imageAlt: "Adari Lens pillar",
        },
      ]}
      title="Six dimensions. One world."
      description="Exclusive lifestyle pillars curated for our members."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "52%",
          title: "HNWI Growth",
          description: "Southeast Asia Market Penetration",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-icon-travel-with-airplane_23-2151037422.jpg",
        },
        {
          id: "m2",
          value: "1:10",
          title: "Specialist Ratio",
          description: "Maximum member dedication",
          imageSrc: "http://img.b2bpic.net/free-vector/ornamental-capital-letters-logo_23-2147679698.jpg",
        },
        {
          id: "m3",
          value: "24/7",
          title: "Availability",
          description: "Always by your side",
          imageSrc: "http://img.b2bpic.net/free-vector/realistic-golden-shield-badges-set_1017-20812.jpg",
        },
        {
          id: "m4",
          value: "4",
          title: "Membership Tiers",
          description: "Tailored for every elite lifestyle",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=usx7nr",
        },
      ]}
      title="The Society Advantage"
      description="Data-driven excellence, human-centric service."
    />
  </div>

  <div id="product" data-section="product">
      <ProductCardThree
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "e1",
          name: "Private Aviation",
          price: "Elite",
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-holding-disposable-coffee-cup-using-mobile-phone_107420-64840.jpg",
        },
        {
          id: "e2",
          name: "F1 Paddock",
          price: "Exclusive",
          imageSrc: "http://img.b2bpic.net/free-photo/analog-landscape-city-with-buildings_23-2149661459.jpg",
        },
        {
          id: "e3",
          name: "Private Island",
          price: "Reserved",
          imageSrc: "http://img.b2bpic.net/free-photo/beach-chair-summer-sky-white_1203-5683.jpg",
        },
        {
          id: "e4",
          name: "Phinisi Voyage",
          price: "Bespoke",
          imageSrc: "http://img.b2bpic.net/free-photo/tropical-beach-with-waterbungalows-maldives_505751-5732.jpg",
        },
        {
          id: "e5",
          name: "Morocco Escape",
          price: "Elite",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-aerial-view-horseback-riding-phuket-beach-shoreline_1308-189676.jpg",
        },
        {
          id: "e6",
          name: "Bespoke Atelier",
          price: "Signature",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-atelier-with-sketches-tools_482257-85311.jpg",
        },
        {
          id: "e7",
          name: "Security Protocols",
          price: "Private",
          imageSrc: "http://img.b2bpic.net/free-photo/duotone-wavy-smoke-black-background_23-2148211021.jpg",
        },
      ]}
      title="A world you didn't know was accessible."
      description="Curated experiences across the globe."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "p1",
          badge: "ACCESS",
          price: "$15k",
          subtitle: "Foundation Membership",
          features: [
            "Concierge",
            "Travel Support",
          ],
        },
        {
          id: "p2",
          badge: "DISTINCTION",
          price: "$35k",
          subtitle: "Enhanced Membership",
          features: [
            "VIP Events",
            "Security Consult",
          ],
        },
        {
          id: "p3",
          badge: "PRESTIGE",
          price: "Private",
          subtitle: "Executive Access",
          features: [
            "Asset Mgmt",
            "Priority Aviation",
          ],
        },
        {
          id: "p4",
          badge: "NOIR",
          price: "Inv.",
          subtitle: "By Invitation Only",
          features: [
            "Infinite Access",
            "Adari Lens",
          ],
        },
      ]}
      title="Four tiers. One world."
      description="Select your level of privilege."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Member A",
          handle: "@society",
          testimonial: "The privilege is truly everything.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/non-binary-person-wearing-retro-clothes_23-2148757535.jpg",
        },
        {
          id: "t2",
          name: "Member B",
          handle: "@global",
          testimonial: "Adari.Privé has changed how I travel.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-glad-pretty-woman-dark-sweater-standing-near-lamps_114579-81861.jpg",
        },
        {
          id: "t3",
          name: "Member C",
          handle: "@luxury",
          testimonial: "Unmatched dedication to security.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-female-looking-window_23-2148415845.jpg",
        },
        {
          id: "t4",
          name: "Member D",
          handle: "@elite",
          testimonial: "Truly exclusive global insights.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/spotlight-portrait-golden-hour_23-2151915134.jpg",
        },
        {
          id: "t5",
          name: "Member E",
          handle: "@private",
          testimonial: "The only society I trust.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-hiding-her-face-front-view_23-2149551255.jpg",
        },
      ]}
      showRating={true}
      title="Testimonials"
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Aman Resorts",
        "Gulfstream",
        "Oetker Collection",
        "Patek Philippe",
        "Christie's",
        "NetJets",
        "LVMH",
      ]}
      title="Curated Partner Network"
      description="Not every business qualifies to be our partner."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Is membership guaranteed?",
          content: "No, all applications are subject to rigorous review.",
        },
        {
          id: "f2",
          title: "What is the Adari Lens?",
          content: "Our exclusive intelligence platform for members.",
        },
        {
          id: "f3",
          title: "Is security included?",
          content: "Yes, security is a core pillar of our society.",
        },
      ]}
      title="Wherever You Are. We Are Already There."
      description="Global footprint of our society network."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="For those who know."
      description="We are currently accepting limited members for Q3 2025."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Name",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/professional-young-woman-holding-mobile-phone_23-2148452658.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "The World",
              href: "#world",
            },
            {
              label: "Experiences",
              href: "#experiences",
            },
          ],
        },
        {
          items: [
            {
              label: "Membership",
              href: "#membership",
            },
            {
              label: "Partners",
              href: "#partners",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Adari.Privé"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
