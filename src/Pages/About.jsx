import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { useTheme } from "../components/ThemeContext";

const steps = [
  {
    title: "Choose a course",
    desc: "Browse the courses, compare the details and enrol in the one that fits your goal.",
  },
  {
    title: "Learn at your pace",
    desc: "Open your lessons from your account and return to them whenever you need to.",
  },
  {
    title: "Practise and test",
    desc: "Use exams and quizzes to find out what you know and what needs more work.",
  },
];

const About = () => {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const muted = isLight ? "text-slate-600" : "text-slate-300";
  const focusRing =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

  return (
    <main className="text_theme pt-[60px] overflow-hidden">
      <section className={isLight ? "bg-[#EDF4F5]" : "bg-[#14263a]"}>
        <div className="max-w-6xl mx-auto px-5 py-14 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              English gets easier when you learn it{" "}
              <span className="underline decoration-[#FFD62E] decoration-[6px] underline-offset-8">
                together
              </span>
            </h1>
            <p className={`mt-7 text-lg leading-relaxed max-w-lg ${muted}`}>
              Crowning English is an online learning platform from Bangladesh.
              We bring courses, exams and practice into one place, so you can
              spend your time learning.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                to="/course"
                className={`bg-[#FFD62E] hover:bg-[#ffe066] text-slate-900 font-bold px-7 py-3 rounded-lg transition-colors duration-300 ${focusRing}`}
              >
                View courses
              </Link>
              <a
                href="#founder"
                className={`font-semibold underline underline-offset-4 ${focusRing}`}
              >
                Meet the founder
              </a>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <img
              src="/Images/banner.png"
              width="564"
              height="442"
              alt="Students reading and studying around a tall stack of books"
              className="w-full max-w-lg h-auto mx-auto"
            />
          </Reveal>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16 lg:py-24">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-bold">
            How you learn with us
          </h2>
          <p className={`mt-4 text-lg max-w-xl ${muted}`}>
            More than 1000 students have registered so far. Here is how it
            works once you join them.
          </p>
        </Reveal>
        <ol className="mt-12 grid md:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 120}>
                <div className="flex items-center gap-4">
                  <span className="shrink-0 w-12 h-12 rounded-full bg-coching-nav_color text-white text-xl font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1 grow rounded-full bg-[#FFD62E]"
                  />
                </div>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className={`mt-2 leading-relaxed ${muted}`}>{step.desc}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="founder"
        className="scroll-mt-[60px] bg-coching-nav_color text-white"
      >
        <div className="max-w-6xl mx-auto px-5 py-16 lg:py-24 grid md:grid-cols-[320px_1fr] gap-12 lg:gap-20 items-center">
          <Reveal>
            <img
              src="/admin.jpg"
              width="853"
              height="1280"
              loading="lazy"
              alt="Shampod Bhowmick"
              className="w-full max-w-[320px] mx-auto aspect-[4/5] object-cover object-top rounded-2xl border-b-8 border-[#FFD62E]"
            />
          </Reveal>
          <Reveal delay={150}>
            <h2 className="text-3xl sm:text-4xl font-bold">Shampod Bhowmick</h2>
            <p className="mt-2 text-lg font-semibold text-[#FFD62E]">
              Founder, Crowning English
            </p>
            <p className="mt-6 text-lg leading-relaxed max-w-xl">
              Shampod is a technology entrepreneur, full-stack web developer
              and the founder of the software company Merinasoft. A passion for
              programming and an interest in teaching led to building a
              platform where people can learn online.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16 lg:py-20">
        <Reveal className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Not sure where to start?
            </h2>
            <p className={`mt-3 text-lg ${muted}`}>
              Tell us your goal and we will help you pick a course.
            </p>
          </div>
          <Link
            to="/contact"
            className={`self-start md:self-auto shrink-0 bg-coching-nav_color hover:bg-[#2b4a59] text-white font-bold px-7 py-3 rounded-lg transition-colors duration-300 ${focusRing}`}
          >
            Contact us
          </Link>
        </Reveal>
      </section>
    </main>
  );
};

export default About;
