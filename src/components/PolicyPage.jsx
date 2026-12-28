import { useEffect, useState } from "react";
import { FaCheck } from "react-icons/fa";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { useTheme } from "./ThemeContext";

// Shared layout for legal pages: intro, sticky contents list and sections.
// A section can hold paragraphs, a check list and numbered clauses.
const PolicyPage = ({
  title: pageTitle,
  intro,
  sections,
  closingTitle,
  closingText,
}) => {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const muted = isLight ? "text-slate-600" : "text-slate-300";
  const divider = isLight ? "border-slate-200" : "border-slate-700";
  const [activeId, setActiveId] = useState(sections[0].id);

  // Highlight the section currently being read.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActiveId(current.target.id);
      },
      { rootMargin: "-100px 0px -65% 0px" },
    );
    sections.forEach(({ id }) => observer.observe(document.getElementById(id)));
    return () => observer.disconnect();
  }, [sections]);

  const goToSection = (event, id) => {
    event.preventDefault();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const section = document.getElementById(id);
    section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    section.focus({ preventScroll: true });
    window.history.replaceState(window.history.state, "", `#${id}`);
  };

  return (
    <main className="text_theme pt-[60px]">
      <section className={isLight ? "bg-[#EDF4F5]" : "bg-[#14263a]"}>
        <Reveal className="max-w-6xl mx-auto px-5 py-14 lg:py-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            {pageTitle}
          </h1>
          <div className="mt-6 space-y-4">
            {intro.map((text) => (
              <p
                key={text}
                className={`text-lg leading-relaxed max-w-2xl ${muted}`}
              >
                {text}
              </p>
            ))}
          </div>
        </Reveal>
      </section>

      <div className="max-w-6xl mx-auto px-5 py-12 lg:py-20 grid lg:grid-cols-[280px_1fr] gap-12 lg:gap-20 items-start">
        <nav aria-labelledby="policy-contents" className="lg:sticky lg:top-24">
          <h2 id="policy-contents" className="font-bold text-lg">
            On this page
          </h2>
          <ul className={`mt-4 border-l-2 ${divider}`}>
            {sections.map(({ id, title }) => {
              const isActive = id === activeId;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(event) => goToSection(event, id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`block -ml-[2px] border-l-4 pl-4 py-2 transition-colors duration-300 ${
                      isActive
                        ? "border-[#FFD62E] font-semibold"
                        : `border-transparent hover:border-slate-400 ${muted}`
                    }`}
                  >
                    {title}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="max-w-2xl">
          {sections.map(({ id, title, paragraphs = [], list, clauses }, index) => (
            <section
              key={id}
              id={id}
              tabIndex={-1}
              className={`scroll-mt-24 outline-none ${
                index > 0 ? `mt-12 pt-12 border-t ${divider}` : ""
              }`}
            >
              <Reveal>
                <h2 className="text-2xl sm:text-3xl font-bold">{title}</h2>
                {paragraphs.map((text) => (
                  <p
                    key={text}
                    className={`mt-4 text-lg leading-relaxed ${muted}`}
                  >
                    {text}
                  </p>
                ))}
                {list && (
                  <ul className="mt-6 space-y-4">
                    {list.map((item) => (
                      <li key={item} className="flex items-start gap-4">
                        <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-[#FFD62E] text-slate-900 flex items-center justify-center">
                          <FaCheck size={11} aria-hidden="true" />
                        </span>
                        <span className={`text-lg leading-relaxed ${muted}`}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {clauses && (
                  <ol className="mt-6 space-y-6">
                    {clauses.map((clause, clauseIndex) => (
                      <li key={clauseIndex} className="flex items-start gap-4">
                        <span className="shrink-0 w-9 text-lg leading-relaxed font-bold">
                          {index + 1}.{clauseIndex + 1}
                        </span>
                        <span
                          className={`min-w-0 text-lg leading-relaxed ${muted}`}
                        >
                          {clause}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
              </Reveal>
            </section>
          ))}

          <div className={`mt-12 pt-12 border-t ${divider}`}>
            <h2 className="text-2xl sm:text-3xl font-bold">
              {closingTitle}
            </h2>
            <p className={`mt-4 text-lg leading-relaxed ${muted}`}>
              {closingText}
            </p>
            <Link
              to="/support"
              className="inline-block mt-6 bg-[#FFD62E] hover:bg-[#ffe066] text-slate-900 font-bold px-7 py-3 rounded-lg transition-colors duration-300"
            >
              Contact support
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PolicyPage;
