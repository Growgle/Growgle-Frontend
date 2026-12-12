import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Compass,
  Cpu,
  FileText,
  Globe2,
  Map,
  Sparkles,
  Target,
} from "lucide-react";
import CareerPreview from "@/components/home/CareerPreview";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import styles from "./home.module.css";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteName,
      url: siteUrl,
      description: siteDescription,
      inLanguage: "en-IN",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      url: siteUrl,
      logo: `${siteUrl}/logo.png`,
      sameAs: ["https://github.com/Growgle"],
    },
  ],
};

const tools = [
  {
    title: "Map the skills you already have",
    description: "Upload your résumé or enter skills yourself. See what you can bring to a role and which skills are worth working on next.",
    icon: Target,
    tone: "blue",
    link: { href: "/profile", label: "Map your skills" },
  },
  {
    title: "Find roles worth exploring",
    description: "Explore jobs and AI career recommendations based on your skills and interests, then prepare for interviews.",
    icon: BriefcaseBusiness,
    tone: "red",
    link: { href: "/careers", label: "Explore careers" },
  },
  {
    title: "Understand what’s changing",
    description: "Connect industry trends and policy shifts to the roles and skills you’re considering.",
    icon: Globe2,
    tone: "orange",
    link: { href: "/trends", label: "Explore trends" },
  },
  {
    title: "Make a plan you can follow",
    description: "Create a roadmap with milestones you can track. Use AI guidance or build it manually, and explore relevant courses and certifications.",
    icon: Map,
    tone: "green",
    link: { href: "/roadmap", label: "Open roadmaps" },
  },
];

const steps = [
  {
    title: "Start with your skills",
    description: "Add a résumé or build your profile by hand.",
    icon: FileText,
  },
  {
    title: "Pick a direction",
    description: "Compare roles with the assistant and look at what’s changing in the industry.",
    icon: Compass,
  },
  {
    title: "Take the next step",
    description: "Turn the skills you need into milestones, courses, and projects you can track.",
    icon: BookOpen,
  },
];

export default function Home() {
  return (
    <div className={styles.landing}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`${styles.container} ${styles.heroStack}`}>
          <div className={styles.heroCopy}>
            <div className={styles.heroLabel}>
              <Sparkles aria-hidden="true" />
              <span>AI-powered career guidance</span>
              <span className={styles.brandDots} aria-hidden="true">
                <i /><i /><i /><i />
              </span>
            </div>
            <h1 id="hero-title">
              Your <span className={styles.titleWord}>AI-powered</span>{" "}
              <span className={styles.titleColor}>career compass</span>
            </h1>
            <p className={styles.heroDescription}>
              Build skills, grow in your role, change careers, or explore a startup idea. Make a plan for what you want to do next.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primary} href="/auth/signup">
                Get started free <ArrowRight size={19} aria-hidden="true" />
              </Link>
              <a className={styles.secondary} href="#try-growgle">
                Try an example <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.previewStage}>
            <CareerPreview />
          </div>
        </div>
      </section>

      <section className={`${styles.container} ${styles.section}`} aria-labelledby="story-title">
        <div className={styles.sectionHeader}>
          <h2 id="story-title">From curiosity to a career plan</h2>
          <p>Follow one interest to a role you could explore, a skill to learn, and a project you can build.</p>
        </div>
        <div className={styles.storyGrid}>
          <article className={styles.storySource}>
            <div className={styles.storyIcon}><Cpu size={25} aria-hidden="true" /></div>
            <p className={styles.storyCategory}>Semiconductors</p>
            <h3>How do engineers test a chip design?</h3>
            <p>
              Before a chip is made, verification engineers test whether its design behaves as intended. A simple digital circuit is a good place to start learning how.
            </p>
            <Link href="/roadmap" className={styles.sourceLink}>
              Explore learning roadmaps <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>
          <div className={styles.storyOutcome}>
            <p className={styles.storyOutcomeLabel}>Example career path</p>
            <ol>
              <li>
                <span className={styles.storyStepIcon}><BriefcaseBusiness size={19} aria-hidden="true" /></span>
                <div><h3>Explore design verification</h3><p>See how verification engineers find design bugs before production.</p></div>
              </li>
              <li>
                <span className={styles.storyStepIcon}><Target size={19} aria-hidden="true" /></span>
                <div><h3>Learn digital logic</h3><p>Start with Verilog and learn to write a testbench.</p></div>
              </li>
              <li>
                <span className={styles.storyStepIcon}><Map size={19} aria-hidden="true" /></span>
                <div><h3>Build a small project</h3><p>Simulate a digital counter and document what your tests cover.</p></div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className={styles.toolsSection} id="tools" aria-labelledby="tools-title">
        <div className={`${styles.container} ${styles.section}`}>
          <div className={styles.sectionHeader}>
            <h2 id="tools-title">Tools for each step</h2>
            <p>Explore options, prepare for a role, and keep track of what you’re learning.</p>
          </div>
          <div className={styles.toolGrid}>
            {tools.map(({ title, description, icon: Icon, tone, link }) => (
              <Link key={title} href={link.href} className={`${styles.tool} ${styles[tone]}`}>
                <span className={styles.toolIcon}><Icon size={23} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className={styles.toolAction}>{link.label} <ArrowUpRight size={16} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
          <p className={styles.serviceNote}>
            Some features depend on connected services.{" "}
            <Link href="/help#availability">Check service availability</Link>.
          </p>
        </div>
      </section>

      <section className={`${styles.container} ${styles.section} ${styles.flow}`} id="how-it-works" aria-labelledby="flow-title">
        <div className={styles.sectionHeader}>
          <h2 id="flow-title">How Growgle works</h2>
        </div>
        <ol className={styles.stepGrid}>
          {steps.map(({ title, description, icon: Icon }) => (
            <li key={title} className={styles.step}>
              <span className={styles.stepIcon}><Icon size={22} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${styles.container} ${styles.finalWrap}`} aria-labelledby="cta-title">
        <div className={styles.finalCard}>
          <div>
            <h2 id="cta-title">What’s your next career move?</h2>
            <p>Start with a skill, an idea, or a direction you want to explore.</p>
          </div>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/auth/signup">
              Start your journey <ArrowRight size={19} aria-hidden="true" />
            </Link>
            <Link className={styles.secondary} href="/auth/login">Sign in</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
