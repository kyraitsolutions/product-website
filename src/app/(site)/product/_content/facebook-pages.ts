/** /product/facebook-pages — edit the text here. Images: public/images/products/facebook-pages/ */
import { BarChart3, EyeOff, MessageCircle, MessagesSquare, Newspaper, ShieldCheck } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("facebook-pages", name, alt);

export const data: ProductData = {
  seo: {
    title: "Facebook Page Comments & Insights in Your CRM: Kyra",
    description: "Reply to, hide or delete Facebook Page comments, see posts and Page insights, and check what Kyra may do, all inside Kyra.",
  },
  hero: {
    badge: "Facebook Pages, inside Kyra",
    title: "Answer comments and track your Facebook Page in one place",
    highlight: "in one place",
    description:
      "See your Page's posts with their reactions, reply to comments, hide spam and follow how the Page is doing, without switching to Facebook. Lead ads from the same Page arrive as leads.",
    points: ["Reply, hide or delete comments", "Page insights for 7, 30 or 90 days", "Posts with reactions and shares"],
    image: img("hero", "Facebook Page insights in Kyra: followers, likes, rating and content views per day"),
  },
  benefits: {
    heading: { title: "Why manage your Page from Kyra", highlight: "Page" },
    items: [
      { icon: MessageCircle, title: "No comment left waiting", description: "Questions under your posts are often buyers. Reply to them where your team already works." },
      { icon: EyeOff, title: "Keep the Page clean", description: "Hide spam or delete a comment in a click, and see which ones are hidden." },
      { icon: BarChart3, title: "Know what works", description: "Content views, engagement, Page visits and followers, straight from Facebook." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "Your Page, without opening Facebook" },
    items: [
      { icon: Newspaper, title: "See every post at a glance", description: "Your Page's recent posts, with their likes, comments and shares, and a link to open each one on Facebook.", points: ["Reactions, comments and shares", "Newest posts first", "Open any post on Facebook"], image: img("step-1", "Facebook Page posts with likes, comments and shares in Kyra") },
      { icon: MessagesSquare, title: "Reply to comments", description: "Open a post's comments, newest first, with their replies. Reply as your Page, hide spam, show it again or delete a comment. Your Page's own replies are marked, so you can see what is answered.", points: ["Reply as your Page", "Hide, show or delete", "Your Page's replies marked"], image: img("step-2", "Comments panel with replies in Kyra") },
      { icon: ShieldCheck, title: "Check what Kyra may do", description: "The Permissions card shows each permission Kyra uses, whether Facebook allowed it, and what it is for. If something is missing, reconnect and tick it in one go.", points: ["Every permission with its purpose", "Allowed or missing at a glance", "Reconnect to allow"], image: img("step-3", "Facebook permissions checked in Kyra") },
    ],
  },
  capabilities: {
    heading: { title: "Facebook Page essentials" },
    items: ["Posts with reactions", "Comment replies", "Hide & delete comments", "Page insights", "7, 30 or 90 day ranges", "Instagram account linked", "Lead ads into the CRM", "Permission check", "Role-based access"],
  },
  faq: [
    { question: "Which Page insights does Kyra show?", answer: "Content views, viewers per day, post engagement, Page visits and followers, plus followers, likes and rating. Facebook shares insights only for Pages with 100 likes or more." },
    { question: "Can my team reply to comments?", answer: "Yes, people whose role can edit Facebook can reply, hide and delete comments. Others can read them." },
    { question: "Do I need to give Kyra extra permissions?", answer: "Replying to and hiding comments needs two Facebook permissions. Kyra lists what is missing and asks you to reconnect to allow it." },
  ],
  cta: { title: "Bring your Facebook Page into Kyra", description: "Connect your Page and answer every comment from one place." },
};
