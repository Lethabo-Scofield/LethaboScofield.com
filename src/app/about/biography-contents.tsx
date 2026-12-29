"use client";

import { useEffect, useRef, useState } from "react";

const sections = [
  { id: "introduction", label: "Introduction" },
  { id: "education", label: "Early life and education" },
  { id: "career", label: "Professional career" },
  { id: "entrepreneurship", label: "Entrepreneurship" },
  { id: "research", label: "Research and innovation" },
  { id: "awards", label: "Awards and recognition" },
  { id: "projects", label: "Projects and technical contributions" },
  { id: "references", label: "References and external links" },
];

export default function BiographyContents() {
  const details = useRef<HTMLDetailsElement>(null);
  const [activeSection, setActiveSection] = useState(sections[0].id);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 900px)");
    let frame = 0;

    function syncDisclosure() {
      if (details.current) details.current.open = !mobile.matches;
    }

    function updateActiveSection() {
      const threshold = Math.min(160, window.innerHeight * 0.3);
      const current = [...sections].reverse().find(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= threshold;
      });
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      setActiveSection(atBottom ? sections[sections.length - 1].id : current?.id ?? sections[0].id);
    }

    function scheduleUpdate() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveSection);
    }

    syncDisclosure();
    updateActiveSection();
    mobile.addEventListener("change", syncDisclosure);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      mobile.removeEventListener("change", syncDisclosure);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, []);

  function closeOnMobile() {
    if (details.current && window.matchMedia("(max-width: 900px)").matches) {
      details.current.open = false;
    }
  }

  return (
    <details ref={details} className="toc" open>
      <summary>On this page</summary>
      <nav aria-label="Table of contents">
        <ul>
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={id === activeSection ? "location" : undefined}
                onClick={closeOnMobile}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
