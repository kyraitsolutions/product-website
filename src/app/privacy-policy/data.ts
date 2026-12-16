/** /privacy-policy — Privacy Policy text (from the live site, unchanged). */
import type { LegalData } from "@/components/sections/legal-document";

export const data: LegalData = {
  title: "Privacy Policy",
  description: "How and why we collect, store, use and share your information when you use our services.",
  lastUpdated: "27 August, 2024",
  intro: [
    'This privacy notice for Kyra IT Solutions Private Limited ("Company", "we", "us", or "our"), describes how and why we might collect, store, use, and/or share ("process") your information when you use our services ("Services"). This includes when you:',
  ],
  introBullets: [
    "Visit our website or any website of ours that links to this privacy notice",
    "Engage with us in other related ways, including any sales, marketing, or events",
  ],
  sections: [
    { id: "personal-information", title: "What personal information do we process?", paragraphs: ["When you visit, use, or navigate our Services, we may process personal information depending on how you interact with us, the choices you make, and the products and features you use."] },
    { id: "sensitive-information", title: "Do we process any sensitive personal information?", paragraphs: ["We do not process sensitive personal information."] },
    { id: "third-parties", title: "Do we receive any information from third parties?", paragraphs: ["We may receive information from public databases, marketing partners, social media platforms, and other outside sources."] },
    { id: "how-we-process", title: "How do we process your information?", paragraphs: ["We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with law."] },
    { id: "safety", title: "How do we keep your information safe?", paragraphs: ["We have organizational and technical processes and procedures in place to protect your personal information."] },
    { id: "rights", title: "What are your privacy rights?", paragraphs: ["Depending on where you are located geographically, the applicable privacy law may mean you have certain rights regarding your personal information."] },
    { id: "contact", title: "How can you contact us?", paragraphs: ["If you have questions or comments about this policy, you may email us at kyraitsolutions@gmail.com.", "Questions or concerns? Reading this privacy notice will help you understand your privacy rights and choices. If you do not agree with our policies and practices, please do not use our Services."] },
  ],
};
