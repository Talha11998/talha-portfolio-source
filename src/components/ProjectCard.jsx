import { ArrowUpRight, Github, ExternalLink } from "lucide-react";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
      <div className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${project.accent}`}>
        <div className="absolute inset-0 opacity-20 grid-dots" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-white/30 bg-white/15 font-display text-3xl font-extrabold text-white shadow-xl backdrop-blur">
          {project.mark}
        </div>
        <span className="absolute bottom-5 left-6 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{project.category}</span>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-ink">{project.name}</h3>
          <ArrowUpRight className="mt-1 shrink-0 text-slate-400" size={19} />
        </div>
        <p className="mt-3 min-h-[76px] text-sm leading-6 text-slate-500">{project.description}</p>
        <ul className="mt-4 space-y-2">
          {project.features.map((feature) => <li key={feature} className="flex gap-2 text-sm text-slate-600"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />{feature}</li>)}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{item}</span>)}
        </div>
        <div className="mt-6 flex items-center gap-4 border-t border-slate-100 pt-5">
          {project.github && <a className="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-indigo-600" href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> Source code</a>}
          {project.live && <a className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800" href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Live demo</a>}
          {project.video_demo && <a className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800" href={project.video_demo} target="_blank" rel="noreferrer"><ExternalLink size={15} />Video Demo</a>}
          {!project.live && <span className="text-xs text-slate-400">Live demo link can be added</span>}
        </div>
      </div>
    </article>
  );
}
