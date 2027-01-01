/** /product/careers-hiring — edit the text here. Images: public/images/products/careers-hiring/ */
import { Briefcase, FileText, Globe, Mail, Share2, Star, Users } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("careers-hiring", name, alt);

export const data: ProductData = {
  seo: {
    title: "Careers Page, Job Posts & Applications: Kyra Careers",
    description: "Publish jobs on your website, collect applications with resumes, review candidates by stage and post jobs on LinkedIn, all from Kyra.",
  },
  hero: {
    badge: "Careers & hiring",
    title: "Hire from your own careers page, managed in Kyra",
    highlight: "managed in Kyra",
    description:
      "Write a job once and it shows on your website with an application form. Applications arrive in Kyra with the resume emailed to your team, and you can share the job on LinkedIn in a click.",
    points: ["Jobs on your website", "Applications by stage", "Post on LinkedIn"],
    image: img("hero", "Kyra Jobs page with live roles, applications and new applicants"),
  },
  benefits: {
    heading: { title: "Why hire with Kyra", highlight: "hire" },
    items: [
      { icon: Globe, title: "Your site, your brand", description: "Open roles appear on your own careers page, not on a job board you don't control." },
      { icon: Users, title: "Every applicant in one list", description: "Stages, ratings and team notes, so nobody gets lost in an inbox." },
      { icon: Share2, title: "Reach more people", description: "Share a job on LinkedIn as yourself or your company Page, with a ready-made post." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "From job post to hire" },
    items: [
      { icon: Briefcase, title: "Write the job", description: "Add the title, team, location, experience and salary, then what the person will do and what you are looking for. Open it to show it on your website, set a closing date if you like, and close it when the role is filled.", points: ["Draft, open or closed", "Optional closing date", "Its own page on your website"], image: img("step-1", "Editing a job in Kyra with website status and LinkedIn") },
      { icon: FileText, title: "Collect applications", description: "Each job page ends with an application form: name, contact details, experience, notice period, links and a resume. Applications arrive in Kyra a moment later, sorted by job and stage.", points: ["Application form on every job", "Resume emailed to your team", "General applications too"], image: img("step-2", "Applications list in Kyra by job and stage") },
      { icon: Star, title: "Review and shortlist", description: "Open an applicant to see their details, move them from New to Screening, Interview, Offer or Hired, rate them and leave notes for the team. The history shows who did what and when.", points: ["Stages from New to Hired", "Ratings and team notes", "Full history of each applicant"], image: img("step-3", "Reviewing an applicant in Kyra with stage, rating and notes") },
      { icon: Mail, title: "Share and stay in control", description: "Choose who gets each application by email, turn the careers page on or off, and connect LinkedIn to post jobs as your profile or your company Page. Your website developer gets a simple API for open jobs and applications.", points: ["Applications emailed where you want", "Post as you or your company Page", "Website API with no key needed"], image: img("step-4", "Careers settings in Kyra: LinkedIn and careers page on your website") },
    ],
  },
  capabilities: {
    heading: { title: "Hiring essentials" },
    items: ["Jobs on your website", "Application form", "Resume by email", "Stages & ratings", "Team notes", "LinkedIn posting", "Closing dates", "General applications", "Website API"],
  },
  faq: [
    { question: "Do I need a new website for the careers page?", answer: "No. Your developer shows the open jobs and the application form on your current site through Kyra's careers API. It needs no key and only shows open jobs." },
    { question: "Where are resumes kept?", answer: "Each resume is emailed to the addresses you choose and isn't stored in Kyra, for the applicant's privacy. The applicant's details stay in Kyra." },
    { question: "Can I post jobs on LinkedIn?", answer: "Yes. Connect LinkedIn once, then post a job as yourself or as a company Page you manage, with suggested text you can edit." },
    { question: "How do I turn Careers on?", answer: "Careers is switched on for your workspace by the Kyra team. Ask us and we'll set it up." },
  ],
  cta: { title: "Make your next hire from your own website", description: "Talk to us to switch on Careers for your workspace." },
};
