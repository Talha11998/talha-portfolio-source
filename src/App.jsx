import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Download,
  Code2,
  Database,
  Layers3,
  Sparkles,
  Send,
  BriefcaseBusiness,
} from "lucide-react";
import Navbar from "./components/Navbar";
import SectionHeading from "./components/SectionHeading";
import ProjectCard from "./components/ProjectCard";
import { profile, skills, projects, internship_experience } from "./data";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

function App() {
  return (
    <div className="overflow-hidden">
      <Navbar />
      <main>
        <section
          id="home"
          className="relative flex min-h-[760px] items-center pt-24"
        >
          <div className="absolute inset-0 -z-10">
            <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-indigo-100/70 blur-3xl" />
            <div className="absolute -left-40 bottom-0 h-[360px] w-[360px] rounded-full bg-cyan-100/60 blur-3xl" />
            <div className="absolute inset-0 opacity-30 grid-dots" />
          </div>
          <div className="container-width grid items-center gap-14 py-20 lg:grid-cols-[1.2fr_.8fr]">
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to opportunities
              </div>
              <p className="mb-4 font-semibold text-slate-500">Hello, I'm</p>
              <h1 className="font-display text-5xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                Talha Khaja
                <br />
                <span className="gradient-text">Hussain.</span>
              </h1>
              <h2 className="mt-6 text-xl font-bold text-slate-700 sm:text-2xl">
                Full-Stack Developer
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
                {profile.intro}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700"
                >
                  Explore my work <ArrowUpRight size={17} />
                </a>
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-ink transition hover:border-indigo-300 hover:text-indigo-700"
                >
                  <Download size={16} /> Download CV
                </a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-5 text-sm font-medium text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} /> {profile.location}
                </span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="transition hover:text-indigo-600"
                >
                  <Github size={19} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="transition hover:text-indigo-600"
                >
                  <Linkedin size={19} />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="transition hover:text-indigo-600"
                >
                  <Mail size={19} />
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative mx-auto w-full max-w-[410px]"
            >
              <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-indigo-200/70 to-cyan-100/70 blur-2xl" />
              <div className="relative rounded-[2rem] border border-white bg-white/80 p-5 shadow-soft backdrop-blur">
                <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-4">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-xs font-semibold text-slate-400">
                    developer.js
                  </span>
                </div>
                <div className="space-y-4 px-3 py-7 font-mono text-sm">
                  <p className="text-slate-400">// A little about how I work</p>
                  <p>
                    <span className="text-violet-600">const</span>{" "}
                    <span className="text-indigo-700">developer</span> = {"{"}
                  </p>
                  <p className="pl-5">
                    <span className="text-sky-700">build</span>:{" "}
                    <span className="text-emerald-700">"useful products"</span>,
                  </p>
                  <p className="pl-5">
                    <span className="text-sky-700">focus</span>:{" "}
                    <span className="text-emerald-700">"clean code"</span>,
                  </p>
                  <p className="pl-5">
                    <span className="text-sky-700">stack</span>: [
                    <span className="text-emerald-700">"React"</span>,{" "}
                    <span className="text-emerald-700">"Node"</span>],
                  </p>
                  <p className="pl-5">
                    <span className="text-sky-700">mindset</span>:{" "}
                    <span className="text-emerald-700">"keep learning"</span>
                  </p>
                  <p>{"};"}</p>
                  <div className="mt-7 rounded-xl bg-slate-50 p-4">
                    <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
                      <span>Building and improving</span>
                      <span className="text-emerald-600">●</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -left-9 top-24 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-soft sm:block">
                <Code2 className="text-indigo-600" size={22} />
                <p className="mt-2 text-xs font-bold text-slate-700">
                  Clean code
                </p>
              </div>
              <div className="absolute -right-7 bottom-16 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-soft sm:block">
                <Sparkles className="text-amber-500" size={22} />
                <p className="mt-2 text-xs font-bold text-slate-700">
                  Always learning
                </p>
              </div>
            </motion.div>
          </div>
          <a
            href="#about"
            className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 md:flex"
          >
            Scroll to explore <ArrowDown size={14} />
          </a>
        </section>

        <section id="about" className="section-pad bg-white">
          <div className="container-width grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <SectionHeading
              eyebrow="About me"
              title="Turning ideas into useful digital experiences."
            />
            <div className="space-y-5 text-base leading-8 text-slate-500">
              <p>
                I'm a developer based in Hyderabad, India, with a background in
                building full-stack web applications. I enjoy working across the
                frontend and backend: shaping responsive interfaces, creating
                REST APIs, implementing authentication and connecting
                applications to databases.
              </p>
              <p>
                My project work includes IT service management, expense
                tracking, toll operations, inventory management and career-path
                visualization. I value practical problem-solving, maintainable
                code and learning the engineering decisions behind production
                applications.
              </p>
              <div className="grid gap-4 pt-3 sm:grid-cols-3">
                {[
                  ["Frontend", "Interfaces that feel clear and intuitive"],
                  ["Backend", "APIs and application logic"],
                  ["Database", "Structured and reliable data"],
                ].map(([title, desc]) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <p className="font-display font-extrabold text-ink">
                      {title}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad bg-slate-50">
          <div className="container-width">
            <SectionHeading
              eyebrow="What I work with"
              title="Skills & technologies"
              description="A practical toolkit for building and shipping full-stack web applications."
              centered
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((skill, index) => {
                const Icon =
                  [Code2, Layers3, Database, BriefcaseBusiness, Sparkles][
                    index
                  ] || Code2;
                return (
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    key={skill.group}
                    className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                      <Icon size={21} />
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-ink">
                      {skill.group}
                    </h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {skill.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="projects" className="section-pad bg-white">
          <div className="container-width">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Selected work"
                title="Projects I've built"
                description="A selection of practical applications that demonstrate my full-stack development experience."
              />
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="mb-12 inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800"
              >
                More on GitHub <ArrowRight size={16} />
              </a>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section-pad bg-slate-50">
          <div className="container-width">
            <SectionHeading
              eyebrow="Career journey"
              title="Experience & education"
              description="My professional foundation and continued development as an engineer."
            />
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h3 className="mb-6 font-display text-xl font-extrabold text-ink">
                  Internship_Experience
                </h3>
                <div className="border-l-2 border-indigo-200 pl-6">
                  {internship_experience.map((item) => (
                    <div
                      key={item.company}
                      className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                    >
                      <span className="absolute -left-[33px] top-7 h-4 w-4 rounded-full border-4 border-slate-50 bg-indigo-600" />
                      <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                        {item.period}
                      </p>
                      <h4 className="mt-2 font-display text-lg font-extrabold text-ink">
                        {item.role}
                      </h4>
                      <p className="mt-1 font-semibold text-slate-600">
                        {item.company}
                      </p>
                      <p className="mt-3 text-sm leading-6 text-slate-500">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-6 font-display text-xl font-extrabold text-ink">
                  Education
                </h3>
                <div className="space-y-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Bachelor's degree
                    </p>
                    <h4 className="mt-2 font-display text-lg font-extrabold text-ink">
                      B.Tech — Electronics & Communication Engineering
                    </h4>
                    <p className="mt-2 text-sm text-slate-500">
                      CMR College of Engineering and Technology
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Intermediate
                    </p>
                    <h4 className="mt-2 font-display text-lg font-extrabold text-ink">
                      Narayana Junior College
                    </h4>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      SSC
                    </p>
                    <h4 className="mt-2 font-display text-lg font-extrabold text-ink">
                      Sada Shiva Concept High School
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-pad bg-white">
          <div className="container-width">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink px-7 py-14 text-center sm:px-14 sm:py-20">
              <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-indigo-600/30 blur-3xl" />
              <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
              <div className="relative mx-auto max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[.22em] text-indigo-300">
                  Get in touch
                </p>
                <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                  Have a project in mind?
                </h2>
                <p className="mx-auto mt-5 max-w-lg leading-7 text-slate-300">
                  I'm interested in full-stack development opportunities and
                  collaborating on useful products. Let's connect.
                </p>
                <a
                  href={`mailto:${profile.email}?subject=Let's%20connect`}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-ink transition hover:-translate-y-0.5 hover:bg-indigo-50"
                >
                  Send me an email <Send size={16} />
                </a>
                <div className="mt-8 flex justify-center gap-5 text-slate-300">
                  <a
                    aria-label="GitHub"
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    aria-label="LinkedIn"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    aria-label="Email"
                    href={`mailto:${profile.email}`}
                    className="hover:text-white"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-slate-50 py-7">
        <div className="container-width flex flex-col items-center justify-between gap-3 text-center text-xs font-medium text-slate-500 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} Talha Khaja Hussain. Built with React &
            Tailwind CSS.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1 hover:text-indigo-600"
          >
            Back to top <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
