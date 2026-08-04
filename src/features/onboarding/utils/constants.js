import { Phone, Zap, Lock, MessageSquare, Globe, Truck, RotateCcw, CheckCircle, HeadphonesIcon } from "lucide-react";

// ─── Left panel step content ─────────────────────────────────────────────────
export const LEFT_PANEL_STEPS = [
  {
    step: 1,
    pill: "Store detected",
    heading: "Set up your AI voice assistant",
    headingMuted: "for your Shopify store.",
    benefits: [
      { icon: Phone, text: "AI handles customer calls 24/7 for orders, tracking, returns" },
      { icon: Zap,   text: "Live Shopify sync so your assistant always knows current stock" },
      { icon: Lock,  text: "Takes 3 minutes to set up" },
    ],
  },
  {
    step: 2,
    pill: "Setting up your store",
    heading: "Tell us about your store so the AI",
    headingMuted: "knows how to represent it.",
    benefits: [
      { icon: MessageSquare, text: "Your description becomes the AI's personality and pitch" },
      { icon: Zap,           text: "Store rating builds the AI's confidence pitch" },
      { icon: Lock,          text: "Your data is encrypted and never sold" },
    ],
  },
  {
    step: 3,
    pill: "Almost there!",
    heading: "Define your policies",
    headingMuted: "the AI will quote these exactly.",
    benefits: [
      { icon: RotateCcw,       text: "Return policy: AI quotes exact window and refund timeline" },
      { icon: Truck,           text: "Shipping policy: AI tells callers expected delivery dates" },
      { icon: HeadphonesIcon,  text: "Support contact is read out when callers need human help" },
      { icon: Globe,           text: "Currency & timezone power call scheduling and pricing" },
    ],
  },
  {
    step: 4,
    pill: "Almost live!",
    heading: "Review your details before",
    headingMuted: "going live.",
    benefits: [
      { icon: CheckCircle, text: "Store details look right" },
      { icon: CheckCircle, text: "Policies configured" },
      { icon: CheckCircle, text: "Accept terms to launch" },
    ],
  },
];

// ─── Service Agreement (read-only) ──────────────────────────────────────────
// Blank fill-in fields removed for digital acceptance flow.
// Client party block replaced with onboarding-context description.

export const TC_SECTIONS = [
  {
    num: "1",
    title: "DEFINITIONS",
    clauses: [
      {
        n: "1.1",
        text: '"Agreement" means this Service Agreement, including any annexures and amendments made in writing by the Parties.',
      },
      {
        n: "1.2",
        text: '"Applicable Law(s)" means all applicable laws, statutes, regulations, rules, guidelines and directions, including the Digital Personal Data Protection Act, 2023 and any rules issued thereunder.',
      },
      {
        n: "1.3",
        text: '"Confidential Information" means any information disclosed by one Party to the other, whether orally or in writing, that is designated as confidential or that reasonably should be understood to be confidential given the nature of the information, including but not limited to business plans, financial information, customer data, technical data, trade secrets, and the terms of this Agreement. Confidential Information shall not include information that: (a) is publicly available without breach of this Agreement; (b) was already known to the receiving Party; (c) was received from a third party without restriction; or (d) was independently developed by the receiving Party.',
      },
      {
        n: "1.4",
        text: '"Intellectual Property" means all patents, trademarks, trade names, domain names, copyrights, designs, databases and all other intellectual property rights, whether registered or unregistered.',
      },
      {
        n: "1.5",
        text: '"Services" means the AI voice calling and related services to be provided by the Service Provider to the Client as mutually agreed between the Parties in writing.',
      },
    ],
  },
  {
    num: "2",
    title: "SCOPE OF SERVICES",
    clauses: [
      { n: "2.1", text: "The scope of Services shall be as mutually agreed between the Parties in writing separately." },
      { n: "2.2", text: "Any additional services beyond the agreed scope shall be mutually agreed in writing by the Parties before commencement." },
    ],
  },
  {
    num: "3",
    title: "FEES AND PAYMENT",
    clauses: [
      { n: "3.1", text: 'The Client shall pay the Service Provider the fees as mutually agreed between the Parties in writing separately ("Fees"). All Fees are exclusive of applicable taxes.' },
      { n: "3.2", text: "The Client shall make payment within 7 (seven) days of receipt of each invoice." },
      { n: "3.3", text: "All payments shall be subject to applicable tax withholding provisions. The Client shall issue tax deduction certificates to the Service Provider as required under Applicable Law." },
      { n: "3.4", text: "The Fees are non-refundable." },
    ],
  },
  {
    num: "4",
    title: "REPRESENTATIONS AND WARRANTIES",
    clauses: [
      {
        n: "4.1",
        text: "Each Party represents and warrants that:",
        list: [
          "It has full power and authority to enter into and perform this Agreement;",
          "This Agreement has been duly authorised and constitutes a valid and binding obligation; and",
          "Performance of this Agreement does not violate any Applicable Law or duty owed to any third party.",
        ],
      },
      {
        n: "4.2",
        text: "The Service Provider represents and warrants that:",
        list: [
          "It has the necessary expertise and capability to provide the Services;",
          "It shall comply with Applicable Laws including data protection laws; and",
          "It shall perform the Services in accordance with generally accepted industry practices.",
        ],
      },
      {
        n: "4.3",
        text: "The Client represents and warrants that:",
        list: [
          "It is in compliance with all Applicable Laws relevant to its business;",
          "It has obtained all necessary consents and authorisations from its end users and data subjects for sharing data with the Service Provider for the purposes of the Services;",
          "Its content, materials and data do not infringe any third-party intellectual property rights; and",
          "It has the full right and authority to disclose such data to the Service Provider.",
        ],
      },
    ],
  },
  {
    num: "5",
    title: "TERM",
    clauses: [
      { n: "5.1", text: 'This Agreement shall be valid for an initial period of 18 months from the Effective Date ("Initial Term").' },
      { n: "5.2", text: 'Upon expiry of the Initial Term, this Agreement shall automatically renew for successive periods of 18 months each ("Renewal Term"), unless either Party provides at least 30 (thirty) days prior written notice of non-renewal. The Initial Term and any Renewal Term(s) are collectively the "Term".' },
    ],
  },
  {
    num: "6",
    title: "TERMINATION",
    clauses: [
      { n: "6.1", text: "Either Party may terminate this Agreement for convenience by providing the other Party with 30 (thirty) days prior written notice." },
      { n: "6.2", text: "Either Party may terminate this Agreement immediately upon written notice if the other Party is in material breach and fails to cure such breach within 15 (fifteen) days of receiving written notice." },
      { n: "6.3", text: "Either Party may terminate this Agreement if the other Party becomes insolvent or bankrupt." },
      { n: "6.4", text: "Upon termination, all outstanding invoices shall become immediately due and payable." },
    ],
  },
  {
    num: "7",
    title: "LIMITATION OF LIABILITY",
    clauses: [
      { n: "7.1", text: "Neither Party shall be liable for any indirect, special, consequential or incidental damages (including loss of data, revenue, profits or opportunities), regardless of the form of claim." },
      { n: "7.2", text: "The maximum aggregate liability of the Service Provider under this Agreement shall be limited to the Fees paid by the Client in the 3 (three) months preceding the date the claim arose, or INR 5,00,000/-, whichever is lesser." },
    ],
  },
  {
    num: "8",
    title: "CONFIDENTIALITY",
    clauses: [
      { n: "8.1", text: "Each Party shall treat the other Party's Confidential Information as strictly confidential and shall not disclose it to any third party without prior written consent." },
      { n: "8.2", text: "Confidential Information may only be used for the purposes of this Agreement." },
      { n: "8.3", text: "Upon termination or upon request, the receiving Party shall return or destroy all Confidential Information and confirm the same in writing." },
      { n: "8.4", text: "These confidentiality obligations shall not apply to disclosure: (a) required by law or court order (with prior notice to the disclosing Party where possible); (b) with written consent of the disclosing Party; or (c) to employees or advisors on a need-to-know basis who are bound by confidentiality obligations." },
    ],
  },
  {
    num: "9",
    title: "DATA USAGE AND AI TRAINING",
    clauses: [
      { n: "9.1", text: "The Client acknowledges that in the course of providing the Services, the Service Provider may generate and use call summaries, interaction metadata and contextual insights derived from calls handled by the Service Provider's AI systems. The Service Provider may retain and use such information solely for service continuity, performance optimisation, quality enhancement and improvement of its AI services." },
      { n: "9.2", text: "The Service Provider may use aggregated data derived from the Services for analytics, benchmarking, model training and enhancement of its AI systems, provided such data does not identify the Client or any individual data subject." },
      { n: "9.3", text: "Upon offboarding of the Client, the Service Provider shall delete the Client's data, provided that such deletion shall not affect AI systems trained or developed using anonymised data." },
      { n: "9.4", text: "The Client shall be responsible for all required consents, disclosures and compliance obligations in respect of AI system deployment, including any mandatory disclosures that interactions involve an AI system." },
    ],
  },
  {
    num: "10",
    title: "INTELLECTUAL PROPERTY",
    clauses: [
      { n: "10.1", text: "Each Party retains all rights in its pre-existing Intellectual Property." },
      { n: "10.2", text: "All AI systems, algorithms, models, architectures, methodologies, tools, platforms, conversation logic, prompts, decision trees, workflows and model optimisations developed by the Service Provider (whether before or during the course of the Services) shall vest solely with the Service Provider." },
      { n: "10.3", text: "All learnings, improvements, model updates and optimisations derived from anonymised data shall constitute Service Provider Intellectual Property." },
      { n: "10.4", text: "The Client shall not modify, reverse engineer, disassemble or create derivative works of any tools, systems or platforms provided by the Service Provider." },
    ],
  },
  {
    num: "11",
    title: "BRANDING AND MARKETING",
    clauses: [
      { n: "11.1", text: "The Client hereby grants the Service Provider the right to use the Client's name, logo, trademarks and branding materials for marketing, promotional and business development purposes, including but not limited to use on the Service Provider's website, social media, case studies, pitch decks and marketing collaterals." },
      { n: "11.2", text: "The Service Provider shall use the Client's branding materials in a manner consistent with any brand guidelines provided by the Client and shall not alter or misrepresent the Client's brand identity." },
    ],
  },
  {
    num: "12",
    title: "INDEPENDENT CONTRACTOR",
    clauses: [
      { n: null, text: "The Service Provider is an independent contractor. Nothing in this Agreement creates a partnership, joint venture, agency, or employment relationship between the Parties. Neither Party has authority to bind the other except as provided herein." },
    ],
  },
  {
    num: "13",
    title: "INDEMNIFICATION",
    clauses: [
      {
        n: "13.1",
        text: "Each Party shall indemnify and hold harmless the other Party from direct losses, claims, costs and damages arising out of:",
        list: [
          "Breach of Applicable Law;",
          "Infringement of third-party Intellectual Property;",
          "Material breach of this Agreement; or",
          "Fraud, willful misconduct or gross negligence.",
        ],
      },
    ],
  },
  {
    num: "14",
    title: "FORCE MAJEURE",
    clauses: [
      { n: "14.1", text: 'Neither Party shall be liable for failure to perform its obligations due to events beyond its reasonable control ("Force Majeure"), including but not limited to natural disasters, war, pandemic, government actions, strikes, or failure of third-party infrastructure or services.' },
      { n: "14.2", text: "The affected Party shall notify the other Party in writing and take reasonable steps to minimise the impact." },
      { n: "14.3", text: "If a Force Majeure event continues beyond 30 (thirty) days, either Party may terminate this Agreement by written notice." },
      { n: "14.4", text: "Force Majeure shall not relieve either Party from the obligation to pay sums already due." },
    ],
  },
  {
    num: "15",
    title: "GENERAL PROVISIONS",
    clauses: [
      { n: "15.1", boldLabel: "Governing Law and Dispute Resolution.", text: "This Agreement shall be governed by the laws of India. Any disputes shall first be resolved through good faith consultation. If unresolved within 30 days, the dispute shall be settled by arbitration under the Arbitration and Conciliation Act, 1996, by a sole arbitrator mutually appointed by the Parties. The seat of arbitration shall be Mumbai, Maharashtra. The language of arbitration shall be English." },
      { n: "15.2", boldLabel: "Notices.", text: "All notices shall be in writing and sent to the addresses on record for each Party." },
      { n: "15.3", boldLabel: "Assignment.", text: "Neither Party may assign this Agreement without the prior written consent of the other Party." },
      { n: "15.4", boldLabel: "Severability.", text: "If any provision is found invalid or unenforceable, it shall be modified to the minimum extent necessary, and the remaining provisions shall continue in full force." },
      { n: "15.5", boldLabel: "Entire Agreement.", text: "This Agreement constitutes the entire agreement between the Parties and supersedes all prior communications and agreements." },
      { n: "15.6", boldLabel: "Amendment.", text: "No amendment shall be valid unless made in writing and signed by both Parties." },
      { n: "15.7", boldLabel: "Waiver.", text: "No failure or delay in exercising any right shall operate as a waiver thereof." },
      { n: "15.8", boldLabel: "Counterparts.", text: "This Agreement may be executed in counterparts, each of which shall be deemed an original." },
    ],
  },
];
