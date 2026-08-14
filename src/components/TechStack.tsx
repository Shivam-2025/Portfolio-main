"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TECH_STACK = [
  {
    category: "Languages",
    description: "Core languages used for systems, scripting, and web development.",
    items: [
      { name: "C++", iconUrl: "https://cdn.simpleicons.org/cplusplus/00599C" },
      { name: "Java", iconUrl: "https://cdn.simpleicons.org/openjdk/F89820" },
      { name: "JavaScript", iconUrl: "https://cdn.simpleicons.org/javascript/F7DF1E" },
      { name: "TypeScript", iconUrl: "https://cdn.simpleicons.org/typescript/3178C6" },
      { name: "Python", iconUrl: "https://cdn.simpleicons.org/python/3776AB" },
    ],
  },
  {
    category: "Frontend",
    description: "Building interactive, performant, and responsive user interfaces.",
    items: [
      { name: "React", iconUrl: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "Tailwind CSS", iconUrl: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
      { name: "HTML5", iconUrl: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "CSS3", iconUrl: "https://cdn.simpleicons.org/css/1572B6" },
      { name: "Redux", iconUrl: "https://cdn.simpleicons.org/redux/764ABC" },
      { name: "TanStack Query", iconUrl: "https://cdn.simpleicons.org/reactquery/FF4154" },
      { name: "Vite", iconUrl: "https://cdn.simpleicons.org/vite/646CFF" },
      { name: "shadcn/ui", iconUrl: "https://cdn.simpleicons.org/shadcnui/ffffff" },
    ],
  },
  {
    category: "Backend",
    description: "Creating robust APIs, microservices, and server-side business logic.",
    items: [
      { name: "Node.js", iconUrl: "https://cdn.simpleicons.org/nodedotjs/339933" },
      { name: "Express.js", iconUrl: "https://cdn.simpleicons.org/express/ffffff" },
      { name: "FastAPI", iconUrl: "https://cdn.simpleicons.org/fastapi/009688" },
      { name: "REST APIs", isCustomSvg: "rest-api" },
    ],
  },
  {
    category: "Databases",
    description: "Managing structured and relational data storage with efficiency.",
    items: [
      { name: "PostgreSQL", iconUrl: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "MySQL", iconUrl: "https://cdn.simpleicons.org/mysql/4479A1" },
    ],
  },
  {
    category: "DevOps & Cloud",
    description: "Deploying, containerizing, and orchestrating cloud platforms and CI/CD pipelines.",
    items: [
      { name: "Docker", iconUrl: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "Docker Compose", iconUrl: "https://cdn.simpleicons.org/docker/2496ED", displayName: "Docker Compose" },
      { name: "GitHub Actions", iconUrl: "https://cdn.simpleicons.org/githubactions/2088FF" },
      { name: "CI/CD", isCustomSvg: "cicd" },
      { name: "Nginx", iconUrl: "https://cdn.simpleicons.org/nginx/009639" },
      { name: "AWS EC2", isCustomSvg: "aws-ec2", displayName: "AWS EC2" },
      { name: "Cloudflare", iconUrl: "https://cdn.simpleicons.org/cloudflare/F38020" },
      { name: "SSL/Certbot", iconUrl: "https://cdn.simpleicons.org/letsencrypt/003A70", displayName: "SSL/Certbot" },
    ],
  },
  {
    category: "SaaS & Tools",
    description: "Integrating payments, auth, version control, and API testing platforms.",
    items: [
      { name: "Clerk", iconUrl: "https://cdn.simpleicons.org/clerk/ffffff" },
      { name: "Stripe", iconUrl: "https://cdn.simpleicons.org/stripe/635BFF" },
      { name: "Git", iconUrl: "https://cdn.simpleicons.org/git/F05032" },
      { name: "GitHub", iconUrl: "https://cdn.simpleicons.org/github/ffffff" },
      { name: "Postman", iconUrl: "https://cdn.simpleicons.org/postman/FF6C37" },
    ],
  },
  {
    category: "Engineering",
    description: "Applying foundational computer science principles and software methodologies.",
    items: [
      { name: "DSA", isCustomSvg: "dsa", displayName: "Data Structures & Algorithms" },
      { name: "OOP", isCustomSvg: "oop", displayName: "OOP" },
      { name: "System Design", isCustomSvg: "system-design", displayName: "System Design" },
      { name: "API Design", isCustomSvg: "api-design", displayName: "API Design" },
      { name: "Testing", isCustomSvg: "testing", displayName: "Testing" },
      { name: "Debugging", isCustomSvg: "debugging", displayName: "Debugging" },
    ],
  },
];

export default function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".tech-item");
      items.forEach((item, i) => {
        gsap.fromTo(
          item,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderIcon = (item: typeof TECH_STACK[0]["items"][0]) => {
    // Custom SVGs for concepts or custom logos
    if ("isCustomSvg" in item && item.isCustomSvg) {
      const className = "w-5 h-5 text-ash group-hover/tile:text-ember transition-colors duration-300";
      switch (item.isCustomSvg) {
        case "rest-api":
          return (
            <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          );
        case "cicd":
          return (
            <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 10a4 4 0 1 1 8 0 4 4 0 0 1-8 0z" />
              <path d="M12 14a4 4 0 1 1 8 0 4 4 0 0 1-8 0z" />
              <path d="M12 10a4 4 0 0 0-4 4" />
              <path d="M12 14a4 4 0 0 0 4-4" />
            </svg>
          );
        case "aws-ec2":
          return (
            <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="7" rx="1.5" />
              <rect x="2" y="14" width="20" height="7" rx="1.5" />
              <circle cx="6" cy="6.5" r="1.5" fill="currentColor" />
              <circle cx="6" cy="17.5" r="1.5" fill="currentColor" />
              <line x1="12" y1="6.5" x2="18" y2="6.5" />
              <line x1="12" y1="17.5" x2="18" y2="17.5" />
              <path d="M7 10v4" strokeDasharray="2 2" />
              <path d="M17 10v4" strokeDasharray="2 2" />
            </svg>
          );
        case "dsa":
          return (
            <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="5" r="2.5" />
              <circle cx="6" cy="12" r="2.5" />
              <circle cx="18" cy="12" r="2.5" />
              <circle cx="12" cy="19" r="2.5" />
              <line x1="10.25" y1="6.75" x2="7.75" y2="10.25" />
              <line x1="13.75" y1="6.75" x2="16.25" y2="10.25" />
              <line x1="7.75" y1="13.75" x2="10.25" y2="17.25" />
              <line x1="16.25" y1="13.75" x2="13.75" y2="17.25" />
            </svg>
          );
        case "oop":
          return (
            <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="6" height="6" rx="1" />
              <rect x="16" y="3" width="6" height="6" rx="1" />
              <rect x="9" y="15" width="6" height="6" rx="1" />
              <path d="M5 9v3a2 2 0 0 0 2 2h2m6 0h2a2 2 0 0 0 2-2V9" />
              <path d="M12 14v1" />
            </svg>
          );
        case "system-design":
          return (
            <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="4" rx="1" />
              <rect x="3" y="17" width="18" height="4" rx="1" />
              <line x1="6" y1="7" x2="6" y2="17" />
              <line x1="12" y1="7" x2="12" y2="17" />
              <line x1="18" y1="7" x2="18" y2="17" />
            </svg>
          );
        case "api-design":
          return (
            <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          );
        case "testing":
          return (
            <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          );
        case "debugging":
          return (
            <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="10" rx="2" />
              <path d="M12 2v3M8 3l1 2M16 3l-1 2" />
              <path d="M6 14H3M6 18H3M18 14h3M18 18h3" />
            </svg>
          );
        default:
          return null;
      }
    }

    // Official brand logo
    return (
      <img
        src={"iconUrl" in item ? item.iconUrl : ""}
        alt={`${item.name} logo`}
        className="w-5 h-5 object-contain transition-transform duration-300 group-hover/tile:scale-110"
        loading="lazy"
      />
    );
  };

  return (
    <section
      ref={sectionRef}
      id="tech-stack"
      className="relative py-16 md:py-24 overflow-hidden"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {/* Top divider */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-iron to-transparent"
        aria-hidden="true"
      />

      {/* Background ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-10 pointer-events-none blur-[160px]"
        style={{ backgroundColor: "var(--ember)" }}
      />

      <div className="section-container relative z-10">
        {/* Section Heading */}
        <div className="mb-14 md:mb-20">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-[2px] bg-ember inline-block rounded-full" />
            <span className="text-ember text-xs font-bold tracking-[0.25em] uppercase">
              Tech Stack
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
            My Arsenal
          </h2>
          <p className="mt-4 text-base md:text-lg text-ash max-w-xl leading-relaxed font-normal">
            A comprehensive landscape of languages, frameworks, cloud services, and paradigms that power my developments.
          </p>
        </div>

        {/* Clean Boxless Editorial Category List */}
        <div className="space-y-12 max-w-4xl mx-auto">
          {TECH_STACK.map((cat, i) => (
            <div
              key={i}
              className="tech-item group pb-12 border-b border-white/10 last:border-b-0 flex flex-col md:flex-row md:items-start justify-between gap-6 md:gap-12 transition-colors duration-300"
            >
              {/* Left Column: Category & Small Description */}
              <div className="md:w-1/3 flex-shrink-0">
                <span
                  className="text-sm font-semibold tracking-wider uppercase block font-mono text-ember mb-2"
                >
                  {cat.category}
                </span>
                <p className="text-xs text-ash leading-relaxed max-w-xs font-normal">
                  {cat.description}
                </p>
              </div>

              {/* Right Column: Grid of Technologies */}
              <div className="md:w-2/3">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {cat.items.map((item, j) => (
                    <div
                      key={j}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-ember/30 hover:bg-white/[0.06] transition-all duration-300 group/tile"
                    >
                      {/* Icon Container */}
                      <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/[0.03] border border-white/5 p-1.5 transition-transform duration-300 group-hover/tile:scale-105">
                        {renderIcon(item)}
                      </div>
                      
                      {/* Text Label */}
                      <span className="text-xs sm:text-sm font-medium text-cloud group-hover/tile:text-white transition-colors duration-200 truncate">
                        {"displayName" in item && item.displayName ? item.displayName : item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
