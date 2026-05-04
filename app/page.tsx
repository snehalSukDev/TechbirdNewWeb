import { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { OutcomeEvidence } from "@/components/sections/OutcomeEvidence";
import { ServicesList } from "@/components/sections/ServicesList";
import { ProductsShowcase } from "@/components/sections/ProductsShowcase";
import { IndustriesTicker } from "@/components/sections/IndustriesTicker";
import { TeamTrust } from "@/components/sections/TeamTrust";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQSection } from "@/components/sections/FAQSection";
import { Clients } from "@/components/sections/Clients";

export const metadata: Metadata = {
  title: "TechBird IT Services: ERP, AI & Custom Software | Pune, India",
  description:
    "TechBird builds ERPNext systems, agentic AI agents, custom web apps and cloud infrastructure for enterprises in India, UK, US and UAE. Based in Pune.",
  openGraph: {
    title: "TechBird IT Services: ERP, AI & Custom Software",
    description:
      "Expert IT services for growing businesses worldwide: ERP, AI, cloud, web, animation and marketing.",
    url: "https://techbirdit.in",
    images: [{ url: "/images/og/og-home.jpg", width: 1200, height: 630 }],
  },
  alternates: {
    canonical: "https://techbirdit.in",
  },
};

const homeFaqs = [
  {
    question: "Which ERPNext partner is best in Pune?",
    answer:
      "TechBird IT Services is a specialist ERPNext and Frappe implementation partner headquartered in Pune. We implement ERPNext end-to-end: requirement mapping, module configuration, data migration, user training and post-go-live support. Our team has delivered ERPNext projects across manufacturing, retail, legal and professional services firms.",
  },
  {
    question: "What is agentic AI and how can it help my business?",
    answer:
      "Agentic AI refers to AI systems that complete multi-step tasks autonomously, without a human directing each step. Unlike a basic chatbot that answers one question at a time, an AI agent can research, decide, act and adapt across a workflow. For businesses, this means automating complex processes: procurement approvals, compliance checks, lead qualification, document review. TechBird builds agentic AI systems using LLMs, RAG pipelines and workflow orchestration frameworks.",
  },
  {
    question:
      "What is RAG and why does it produce more accurate results than standard AI?",
    answer:
      "RAG (Retrieval-Augmented Generation) is a technique where an AI model retrieves relevant information from your own data before generating a response. Instead of relying only on what it was trained on, the model searches a knowledge base (your documents, policies, legal texts, product data) and uses that to answer accurately. This eliminates hallucinations and keeps answers grounded in your actual information. TechBird builds RAG pipelines for enterprise knowledge bases, legal research tools and customer support systems.",
  },
  {
    question: "What is Kulkee?",
    answer:
      "Kulkee is TechBird's AI assistant built specifically for Indian GST and Income Tax law. It answers compliance queries, cites exact act sections and CBIC notifications, and flags updates relevant to your client portfolio. It is designed for chartered accountants, tax lawyers and in-house finance teams who need fast, accurate legal research, not a generic chatbot answer.",
  },
  {
    question: "How do you automate GST compliance research with AI?",
    answer:
      "GST compliance automation works in two layers. The first is document processing: extracting invoice data, matching HSN codes and calculating tax liability automatically. The second is law research: interpreting GST circulars, notifications and tribunal rulings in response to specific queries. Kulkee handles the second layer. For the first, TechBird builds ERPNext-integrated workflows that automate GST filing data preparation and flag discrepancies before submission.",
  },
  {
    question: "What does TechBird IT Services do?",
    answer:
      "TechBird IT Services is a Pune-based technology company that builds ERPNext systems, agentic AI tools, custom web applications, cloud infrastructure and proprietary software products for enterprises. We also produce 2D and 3D animation, VFX and AR/VR experiences, and run digital marketing and MarTech programmes. Our clients are in India, the UK, the United States and the UAE. Our proprietary products include Kulkee (legal AI for Indian tax law), HRMS, Practice Management, Litigation Management, and several other enterprise tools.",
  },
];

const schemaData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://techbirdit.in/#organization",
    name: "TechBird IT Services",
    url: "https://techbirdit.in",
    logo: {
      "@type": "ImageObject",
      url: "https://techbirdit.in/images/logo.svg",
      width: 400,
      height: 100,
    },
    description:
      "TechBird IT Services is a Pune-based technology company delivering ERP implementation, AI solutions, web development, cloud DevOps, animation, and digital marketing to businesses in India, the UK, the US, and the UAE.",
    foundingDate: "2020",
    email: "info@techbirdit.in",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411001",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    sameAs: [
      "https://www.linkedin.com/company/techbirdit",
      "https://twitter.com/techbirdit",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "info@techbirdit.in",
        availableLanguage: ["English", "Hindi"],
        areaServed: ["IN", "GB", "US", "AE"],
      },
    ],
    knowsAbout: [
      "ERP Implementation",
      "Frappe Framework",
      "ERPNext",
      "Artificial Intelligence",
      "Machine Learning",
      "Web Development",
      "Cloud Computing",
      "DevOps",
      "Digital Marketing",
      "Animation",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://techbirdit.in/#website",
    url: "https://techbirdit.in",
    name: "TechBird IT Services",
    description:
      "ERP, AI, Cloud, Web Development, Animation and Digital Marketing services from Pune, India",
    publisher: { "@id": "https://techbirdit.in/#organization" },
    inLanguage: "en-IN",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={schemaData} />
      <Hero />

      <ServicesList />
      <ProductsShowcase />
      <OutcomeEvidence />
      <IndustriesTicker />
      <Clients />
      <FAQSection faqs={homeFaqs} title="Questions we get asked most" />
      <TeamTrust />
      <CTABanner
        title="Most projects start with a 30-minute call."
        description="Tell us what you're trying to build, or what's currently broken. We come to the first conversation prepared: we'll have read your brief, looked at your industry, and formed an initial view before we say a word. No 47-page deck. No NDAs on call one. Just a direct conversation about whether we're the right team for your problem."
        primaryText="Book 30 Minutes"
        primaryHref="/contact"
      />
    </>
  );
}
