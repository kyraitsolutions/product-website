/** /cookies — Cookie Policy text (from the live site). */
import type { LegalData } from "@/components/sections/legal-document";

export const data: LegalData = {
  title: "Cookie Policy",
  description:
    "This Cookie Policy explains how Kyra AI CRM uses cookies and similar technologies to recognize you when you visit our website and platform.",

  lastUpdated: "July 4, 2026",

  sections: [
    {
      id: "what-are-cookies",
      title: "What are Cookies?",
      paragraphs: [
        "Cookies are small text files stored on your device that help websites remember information about your visit."
      ]
    },

    {
      id: "how-we-use",
      title: "How We Use Cookies",

      bullets: [
        "Authentication",
        "Security",
        "Remember preferences",
        "Analytics",
        "Performance monitoring"
      ]
    },

    {
      id: "cookie-types",

      title: "Types of Cookies",

      table: {
        headers: [
          "Cookie",
          "Purpose",
          "Duration"
        ],

        rows: [
          [
            "Essential",
            "Login & Security",
            "Session"
          ],

          [
            "Preference",
            "Language & Theme",
            "1 Year"
          ],

          [
            "Analytics",
            "Improve Website",
            "2 Years"
          ]
        ]
      }
    },

    {
      id: "cookies-we-use",
      title: "Cookies and storage we use",
      table: {
        headers: ["Name or tool", "Set by", "Purpose", "How long"],
        rows: [
          ["Sign-in session", "Kyra", "Keeps you signed in to the dashboard", "Until you sign out, up to 30 days"],
          ["theme", "Kyra", "Remembers light or dark mode (browser storage)", "Until you clear it"],
          ["Chatbot visitor ID", "Kyra", "Links a website chat to the same visitor on return visits (browser storage)", "Until you clear it"],
          ["_ga, _ga_*", "Google Analytics", "Counts visits and shows which pages are used, without identifying you", "Up to 2 years"],
          ["_clck, _clsk, CLID", "Microsoft Clarity", "Shows how visitors use pages so we can fix problems", "Up to 1 year"],
        ],
      },
    },

    {
      id: "manage",

      title: "Managing Cookies",

      paragraphs: [
        "Most browsers allow you to control cookies through browser settings. Disabling some cookies may affect platform functionality."
      ]
    }
  ]
};