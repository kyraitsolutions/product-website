/** /terms — Terms & Conditions text (from the live site, unchanged). */
import type { LegalData } from "@/components/sections/legal-document";

export const data: LegalData = {
  title: "Terms & Conditions",
  description: "The terms that govern your use of Kyra's services.",
  lastUpdated: "27 January, 2024",
  intro: [
    'These Terms and Conditions ("Terms", "Terms and Conditions") govern your relationship with our services operated by Kyra IT Solutions Private Limited ("Company", "we", "us", or "our").',
    "By accessing or using our Services, you agree to be bound by these Terms. If you do not agree with any part of the Terms, then you may not access the Services.",
  ],
  sections: [
    { id: "use-of-services", title: "Use of Services", paragraphs: ["You agree to use the Services only for lawful purposes and in accordance with these Terms. You must not use the Services in any way that violates applicable laws or regulations."] },
    { id: "intellectual-property", title: "Intellectual Property", paragraphs: ["The Services and their original content, features, and functionality are and will remain the exclusive property of Kyra IT Solutions Communications Private Limited and its licensors."] },
    { id: "user-accounts", title: "User Accounts", paragraphs: ["When you create an account with us, you must provide information that is accurate, complete, and current at all times."] },
    { id: "termination", title: "Termination", paragraphs: ["We may terminate or suspend access to our Services immediately, without prior notice or liability, for any reason whatsoever."] },
    { id: "liability", title: "Limitation of Liability", paragraphs: ["In no event shall Kyra IT Solutions, nor its directors, employees, or partners, be liable for any indirect, incidental, special, consequential, or punitive damages."] },
    { id: "changes", title: "Changes to Terms", paragraphs: ["We reserve the right to modify or replace these Terms at any time. It is your responsibility to review these Terms periodically."] },
    { id: "contact", title: "Contact Us", paragraphs: ["If you have any questions about these Terms, please contact us at kyraitsolutions@gmail.com."] },
  ],
};
