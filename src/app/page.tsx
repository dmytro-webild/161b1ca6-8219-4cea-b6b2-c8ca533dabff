"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Shield, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="medium"
        background="floatingGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="AI Chat"
      button={{
        text: "Try for Free",
        href: "#pricing",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "downward-rays-animated-grid",
      }}
      title="Unleash Your Ideas with AI Chat"
      description="Experience the next generation of conversational AI. Our advanced platform understands, generates, and assists with unparalleled precision and creativity, transforming how you interact with technology."
      tag="Powered by cutting-edge AI"
      buttons={[
        {
          text: "Get Started",
          href: "#pricing",
        },
        {
          text: "Learn More",
          href: "#features",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-vector/fitness-mobile-app-infographic-flat-design_52683-15794.jpg",
          imageAlt: "Futuristic AI chat interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/representations-user-experience-interface-design_23-2150104511.jpg",
          imageAlt: "Human hand interacting with holographic AI",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/gradient-infographic-element-collection_52683-6617.jpg",
          imageAlt: "Gradient infographic element collection",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/gradient-dark-mode-app-template_23-2150513313.jpg",
          imageAlt: "Gradient dark mode app template",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/gradient-dark-mode-app-template_23-2150513319.jpg",
          imageAlt: "Gradient dark mode app template",
        },
      ]}
      mediaAnimation="entrance-slide"
      rating={5}
      ratingText="Trusted by thousands of innovators"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Natural Language Understanding",
          description: "Our AI comprehends context, nuance, and intent, providing highly relevant and accurate responses.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-immersed-digital-data-binary-code_23-2152004080.jpg",
          imageAlt: "Abstract graphic symbolizing AI's deep understanding",
        },
        {
          title: "Real-time, Dynamic Responses",
          description: "Engage in fluid conversations with instant replies, making interactions feel natural and efficient.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-graph-computer-illustration_23-2151884874.jpg",
          imageAlt: "Dynamic graphic depicting real-time AI response",
        },
        {
          title: "Multilingual Support",
          description: "Communicate effortlessly in multiple languages, breaking down barriers and connecting you globally.",
          imageSrc: "http://img.b2bpic.net/free-photo/literacy-abc-icon-alphabet-concept_53876-120483.jpg",
          imageAlt: "Image illustrating multilingual AI capabilities",
        },
      ]}
      title="Powerful AI Capabilities"
      description="Our AI goes beyond simple conversations, offering a suite of features designed to enhance your productivity and creativity."
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Innovating Conversations with ",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/blurred-night-lights_23-2148139360.jpg",
          alt: "Abstract secure data center",
        },
        {
          type: "text",
          content: " Advanced AI",
        },
      ]}
      buttons={[
        {
          text: "Our Vision",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "users",
          value: "2.5M+",
          title: "Active Users",
          description: "Engaging daily with our AI platform.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-character-emerging-from-smartphone_23-2151336688.jpg",
          imageAlt: "Abstract digital crowd of stylized human silhouettes",
        },
        {
          id: "conversations",
          value: "100M+",
          title: "Conversations Handled",
          description: "Seamless interactions processed monthly.",
          imageSrc: "http://img.b2bpic.net/free-photo/5g-network-smart-city-background-technology_53876-108516.jpg",
          imageAlt: "Graphic depicting millions of conversations",
        },
        {
          id: "accuracy",
          value: "99.9%",
          title: "Response Accuracy",
          description: "Delivering precise and reliable information.",
          imageSrc: "http://img.b2bpic.net/free-photo/prism-dispersing-light-concept_23-2148599250.jpg",
          imageAlt: "Abstract visualization of high AI accuracy",
        },
      ]}
      title="Impactful Achievements"
      description="Our growth is a testament to the power and reliability of our AI, continually pushing the boundaries of what's possible."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          date: "July 15, 2024",
          title: "Revolutionary Productivity Tool",
          quote: "AI Chat has completely changed how I approach problem-solving. Its ability to grasp complex concepts and provide concise, accurate information is simply phenomenal. A must-have for any professional!",
          tag: "Productivity",
          avatarSrc: "http://img.b2bpic.net/free-photo/empowered-business-woman-office_23-2149279555.jpg",
          avatarAlt: "Sarah Johnson",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-green-background_23-2151820868.jpg",
          imageAlt: "AI chat interface on laptop",
        },
        {
          id: "2",
          name: "Michael Chen",
          date: "July 12, 2024",
          title: "Indispensable for My Workflow",
          quote: "As a CTO, efficiency is key. AI Chat seamlessly integrates into our development workflow, from debugging to generating code snippets. It's like having an extra team member working 24/7.",
          tag: "Development",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-successful-middle-aged-business-leader_1262-5690.jpg",
          avatarAlt: "Michael Chen",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-holding-smartphone_23-2148291496.jpg",
          imageAlt: "AI chat app on smartphone",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          date: "July 10, 2024",
          title: "Boosted Creative Output",
          quote: "The creative assistance I get from AI Chat is unparalleled. It helps me brainstorm ideas, draft marketing copy, and overcome creative blocks faster than ever before. Truly a game-changer!",
          tag: "Creativity",
          avatarSrc: "http://img.b2bpic.net/free-photo/startup-worker-uses-laptop-open-space-reviewing-project-data-documents-workstation-executive-assistant-working-marketing-strategy-business-development-ai-developer_482257-65810.jpg",
          avatarAlt: "Emily Rodriguez",
          imageSrc: "http://img.b2bpic.net/free-photo/mature-developer-coding-cloud-computing-with-ai-chatbot-pc_482257-119990.jpg",
          imageAlt: "AI-generated content on desktop",
        },
        {
          id: "4",
          name: "David Kim",
          date: "July 8, 2024",
          title: "Exceptional Support for Research",
          quote: "Navigating vast amounts of information used to be daunting. AI Chat's ability to summarize research papers and extract key data points has made my research process incredibly efficient.",
          tag: "Research",
          avatarSrc: "http://img.b2bpic.net/free-photo/crazy-businessman-happy-expression_1194-3626.jpg",
          avatarAlt: "David Kim",
          imageSrc: "http://img.b2bpic.net/free-photo/person-home-working-late-night_23-2150064912.jpg",
          imageAlt: "AI code assistant interface on tablet",
        },
        {
          id: "5",
          name: "Jessica Lee",
          date: "July 5, 2024",
          title: "Streamlined Daily Operations",
          quote: "From answering customer queries to managing internal communications, AI Chat has streamlined many of our daily operations, freeing up valuable time for our team to focus on core tasks.",
          tag: "Operations",
          avatarSrc: "http://img.b2bpic.net/free-photo/general-manager-night-meeting-analyzes-global-market-data-financial-forecast-monthly_482257-132890.jpg",
          avatarAlt: "Jessica Lee",
          imageSrc: "http://img.b2bpic.net/free-photo/covid-virus-3d-modeling_23-2149072258.jpg",
          imageAlt: "AI data analysis dashboard",
        },
      ]}
      title="What Our Users Say"
      description="Hear directly from our satisfied users who are transforming their daily tasks and projects with AI Chat."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "AssetFusion",
        "CognitoCorp",
        "DataStream Innovations",
        "Synthetix Solutions",
        "CipherGuard Security",
        "Quantus Financial",
        "CloudVertex Tech",
      ]}
      title="Trusted by Leading Innovators"
      description="Our AI solutions are adopted by forward-thinking companies worldwide, driving efficiency and innovation across industries."
      tag="Our Partners"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Free Tier",
          badgeIcon: Sparkles,
          price: "$0",
          subtitle: "Perfect for personal use",
          buttons: [
            {
              text: "Start Free",
              href: "#contact",
            },
          ],
          features: [
            "100 AI queries/month",
            "Standard response speed",
            "Basic language model access",
            "Community support",
          ],
        },
        {
          id: "pro",
          badge: "Popular",
          badgeIcon: Star,
          price: "$29/month",
          subtitle: "For power users & small teams",
          buttons: [
            {
              text: "Get Pro",
              href: "#contact",
            },
          ],
          features: [
            "Unlimited AI queries",
            "Fast response speed",
            "Advanced language models",
            "Priority email support",
            "Early access to new features",
          ],
        },
        {
          id: "enterprise",
          badge: "Custom",
          badgeIcon: Shield,
          price: "Contact Us",
          subtitle: "Tailored for large organizations",
          buttons: [
            {
              text: "Contact Sales",
              href: "#contact",
            },
          ],
          features: [
            "Customizable query limits",
            "Dedicated infrastructure",
            "Enterprise-grade security",
            "24/7 Premium support",
            "On-premise deployment options",
          ],
        },
      ]}
      title="Choose Your AI Plan"
      description="Unlock the full potential of AI with flexible plans tailored to your needs, from individual exploration to enterprise solutions."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "What kind of AI is this?",
          content: "Our platform utilizes a cutting-edge large language model (LLM) specifically trained for natural language understanding and generation, capable of handling diverse queries and creative tasks.",
        },
        {
          id: "2",
          title: "Is my data private and secure?",
          content: "Yes, data privacy and security are paramount. We employ robust encryption protocols and strict access controls to ensure your conversations and data remain confidential and protected.",
        },
        {
          id: "3",
          title: "Can I integrate this AI into my existing applications?",
          content: "Absolutely! We provide a comprehensive API that allows seamless integration of our AI capabilities into your websites, applications, and workflows. Documentation is available upon request.",
        },
        {
          id: "4",
          title: "What's the difference between Free and Pro plans?",
          content: "The Free plan offers basic access for personal use with limited queries. The Pro plan unlocks unlimited queries, faster response times, advanced models, and priority support, ideal for professional and team use.",
        },
        {
          id: "5",
          title: "How does the AI handle complex queries?",
          content: "Our AI is designed with advanced contextual understanding, allowing it to process and respond to highly complex and multi-part queries with impressive accuracy and relevance. It learns from interactions to improve over time.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/elevated-view-glass-with-shadow-blue-backdrop_23-2147948669.jpg"
      imageAlt="Abstract 3D render of interconnected floating question mark icons"
      mediaAnimation="entrance-slide"
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about our AI chat platform, features, and pricing."
      faqsAnimation="entrance-slide"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch with AI Chat"
      description="Have questions or ready to elevate your experience? Reach out to our team, and we'll help you explore the possibilities."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 5,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-vector/abstract-sphere-explosion_1217-1226.jpg"
      imageAlt="Abstract digital communication network graphic"
      mediaAnimation="entrance-slide"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "API",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Blog",
              href: "#",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Support",
              href: "#contact",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 AI Chat. All rights reserved."
      bottomRightText="Privacy Policy | Terms of Service"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
