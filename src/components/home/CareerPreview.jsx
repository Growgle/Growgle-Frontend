"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Check, Lightbulb, Map, Target } from "lucide-react";
import styles from "./CareerPreview.module.css";

const examples = [
  {
    label: "Find a skill gap",
    tone: "skills",
    prompt: "What should I learn to grow from frontend into full-stack work?",
    icon: Target,
    results: [
      { title: "API design", detail: "Build and test a REST API.", value: "Learn first" },
      { title: "SQL and data modelling", detail: "Design the tables behind a real feature.", value: "Practise next" },
      { title: "Deployment", detail: "Ship a project and document your decisions.", value: "Apply it" },
    ],
  },
  {
    label: "Find roles",
    tone: "roles",
    prompt: "What roles fit a React + Python developer?",
    icon: BriefcaseBusiness,
    results: [
      { title: "Full-stack engineer", detail: "Build the interface and the services behind it.", value: "94% match" },
      { title: "ML platform engineer", detail: "Help teams deploy and monitor models.", value: "88% match" },
      { title: "Developer advocate", detail: "Teach developers through demos and docs.", value: "82% match" },
    ],
  },
  {
    label: "Plan a roadmap",
    tone: "roadmap",
    prompt: "Give me a four-week plan for my first portfolio project.",
    icon: Map,
    results: [
      { title: "Define the project", detail: "Scope the problem and sketch the main screens.", value: "Week 1" },
      { title: "Build the core flow", detail: "Test it with a few people, then deploy it.", value: "Weeks 2–3" },
      { title: "Tell the story", detail: "Write a case study and rehearse the demo.", value: "Week 4" },
    ],
  },
  {
    label: "Startup idea",
    tone: "startup",
    prompt: "I have an idea for a campus tutoring startup. How could I test it?",
    icon: Lightbulb,
    results: [
      { title: "Talk to students and tutors", detail: "Find out how they arrange sessions and where they get stuck.", value: "Discover" },
      { title: "Try a manual pilot", detail: "Use a sign-up form to match a few students and tutors.", value: "Test" },
      { title: "Review what happened", detail: "Track completed sessions and ask what would make people return.", value: "Learn" },
    ],
  },
];

export default function CareerPreview() {
  const [selected, setSelected] = useState(0);
  const example = examples[selected];
  const Icon = example.icon;

  return (
    <section className={styles.preview} id="try-growgle" aria-labelledby="preview-title" tabIndex={-1}>
      <header className={styles.header}>
        <Image className={styles.mark} src="/growgle-icon-192.png" alt="" width={40} height={40} />
        <div>
          <h2 id="preview-title">Growgle Assistant</h2>
          <p>Interactive example</p>
        </div>
      </header>

      <div className={styles.options} role="group" aria-label="Assistant examples">
        {examples.map(({ label }, index) => (
          <button
            type="button"
            key={label}
            aria-pressed={selected === index}
            aria-controls="assistant-preview"
            onClick={() => setSelected(index)}
          >
            {selected === index && <Check size={14} aria-hidden="true" />}
            {label}
          </button>
        ))}
      </div>

      <div id="assistant-preview" className={styles.response} aria-live="polite" aria-atomic="true">
        <div className={styles.example} data-tone={example.tone} key={example.label}>
          <p className={styles.prompt}>{example.prompt}</p>
          <ul className={styles.results} aria-label="Example results">
            {example.results.map(({ title, detail, value }) => (
              <li key={title}>
                <span className={styles.resultIcon}><Icon size={18} aria-hidden="true" /></span>
                <div>
                  <p className={styles.resultTitle}>{title}</p>
                  <p className={styles.resultDetail}>{detail}</p>
                </div>
                <span className={styles.resultValue}>{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.footer}>
        <span>Sample results</span>
        <Link href="/explore" className={styles.open}>
          Open assistant <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
