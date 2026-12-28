import {
  FaEnvelope,
  FaFacebookF,
  FaPhoneAlt,
  FaPlus,
  FaWhatsapp,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { useTheme } from "../components/ThemeContext";

const channels = [
  {
    name: "WhatsApp",
    value: "+880 1325-888939",
    href: "https://wa.me/8801325888939",
    external: true,
    Icon: FaWhatsapp,
  },
  {
    name: "Phone",
    value: "01746-185116",
    href: "tel:+8801746185116",
    Icon: FaPhoneAlt,
  },
  {
    name: "Email",
    value: "merinasoftteam@gmail.com",
    href: "mailto:merinasoftteam@gmail.com",
    Icon: FaEnvelope,
  },
  {
    name: "Facebook group",
    value: "groups/merinasoft",
    href: "https://www.facebook.com/groups/merinasoft/",
    external: true,
    Icon: FaFacebookF,
  },
];

const fixes = [
  {
    question: "My video is not playing",
    answer:
      "Course videos are protected, so they only play on supported devices and browsers. Our guide lists what works and how to fix common problems.",
    to: "/supported-browsers",
    action: "Open the video guide",
  },
  {
    question: "I forgot my password",
    answer:
      "Enter the email address you signed up with. We will send you a one-time code so you can set a new password.",
    to: "/forget-password",
    action: "Reset my password",
  },
  {
    question: "I was logged out of my account",
    answer:
      "Your account works on one device at a time. Logging in on a second device logs you out of the first, so log in again on the one you want to use.",
    to: "/login",
    action: "Log in",
  },
  {
    question: "Where are the courses I enrolled in?",
    answer:
      "Log in and open My Courses. Every course you have enrolled in is listed there.",
    to: "/user/my-courses",
    action: "Go to My Courses",
  },
  {
    question: "I have a question about a payment",
    answer:
      "Check your transactions first. If something looks wrong, message us with the course name and the payment details.",
    to: "/user/transactions",
    action: "View my transactions",
  },
];

const Support = () => {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const muted = isLight ? "text-slate-600" : "text-slate-300";
  const divider = isLight ? "border-slate-300" : "border-slate-600";

  return (
    <main className="text_theme pt-[60px] overflow-hidden">
      <section className={isLight ? "bg-white" : ""}>
        <div className="max-w-6xl mx-auto px-5 py-14 lg:py-20 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal>
            <img
              src="/Images/support.jpg"
              width="225"
              height="225"
              alt=""
              className="w-24 h-24 rounded-full object-cover"
            />
            <h1 className="mt-7 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Stuck? Talk to a real person
            </h1>
            <p className={`mt-6 text-lg leading-relaxed max-w-md ${muted}`}>
              Our team can help with courses, videos, payments and your
              account. We are available every day from 10 AM to 10 PM.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <ul className="bg-white text-slate-900 rounded-2xl overflow-hidden border border-slate-200 divide-y divide-slate-200">
              {channels.map(({ name, value, href, external, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    {...(external && { target: "_blank", rel: "noreferrer" })}
                    className="group flex items-center gap-5 px-5 sm:px-7 py-5 hover:bg-[#FFF6CC] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4"
                  >
                    <span className="shrink-0 w-12 h-12 rounded-full bg-[#FFD62E] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold text-lg">{name}</span>
                      <span className="block text-slate-600 break-words">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className={isLight ? "bg-[#EDF4F5]" : "bg-[#14263a]"}>
        <div className="max-w-6xl mx-auto px-5 py-16 lg:py-24 grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-20">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold">Quick fixes</h2>
            <p className={`mt-4 text-lg leading-relaxed ${muted}`}>
              Most problems have a short answer. Look here first, it may save you
              a call.
            </p>
          </Reveal>
          <Reveal delay={120} className={`border-t ${divider}`}>
            {fixes.map(({ question, answer, to, action }) => (
              <details key={question} className={`group border-b ${divider}`}>
                <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-lg font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                  {question}
                  <FaPlus
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  />
                </summary>
                <div className="pb-6 pr-10">
                  <p className={`leading-relaxed ${muted}`}>{answer}</p>
                  <Link
                    to={to}
                    className="inline-block mt-4 font-bold underline decoration-[#FFD62E] decoration-4 underline-offset-4"
                  >
                    {action}
                  </Link>
                </div>
              </details>
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  );
};

export default Support;
