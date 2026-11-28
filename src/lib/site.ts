/**
 * Canonical site URL, resolved in priority order:
 *  1. NEXT_PUBLIC_SITE_URL  — set this to your production domain on Vercel
 *  2. VERCEL_URL            — auto-set on Vercel (preview + prod) deployments
 *  3. localhost             — local dev fallback
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const siteConfig = {
  name: "Samarth Kapoor",
  role: "AI Product Manager Intern",
  title: "Samarth Kapoor — AI Product Management & Software Engineering",
  description:
    "Samarth Kapoor is a Computer Science undergraduate and AI Product Manager Intern at RabbittAI, building AI products, automation tools, and full-stack applications.",
  email: "samarthkapoorr1@gmail.com",
  githubUrl: "https://github.com/SamarthKapoor1721",
  linkedinUrl: "https://www.linkedin.com/in/samarthkapoor1",
  // Drop the PDF at public/resume.pdf — the preview/download button reads it from here.
  resumeUrl: "/resume.pdf",
  resumeFilename: "Samarth-Kapoor-Resume.pdf",
};
