import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, AlertTriangle, ExternalLink } from 'lucide-react';
import { PageHeader, SectionCard } from '../components/ui/PageHeader';
import { useProgress } from '../hooks/useProgress';
import { projects, getProjectBySlug } from '../data/projects';
import { modules } from '../data/modules';
import NotFound from './NotFound';

const checklistSteps = [
  { id: 'components', label: 'Components collected' },
  { id: 'wiring', label: 'Wiring completed' },
  { id: 'code', label: 'Code uploaded' },
  { id: 'tested', label: 'Hardware tested' },
];

export default function ProjectPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const { progress, toggleProjectStep, markProjectComplete } = useProgress();

  if (!project) return <NotFound />;

  const state = progress.projects[project.id] || { completed: false, checklist: {} };
  const idx = projects.findIndex((p) => p.id === project.id);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];
  const related = modules.filter((m) => project.relatedModules.includes(m.id));

  return (
    <div>
      <PageHeader
        eyebrow={`Project ${project.number} / 09`}
        title={project.title}
        lead={project.summary}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-md border border-[var(--line)] px-3 py-1.5 font-[var(--font-mono)] text-[0.72rem] text-[var(--text-muted)]">{project.difficulty}</span>
          <span className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] px-3 py-1.5 font-[var(--font-mono)] text-[0.72rem] text-[var(--text-muted)]"><Clock size={13} /> {project.duration}</span>
          <button
            onClick={() => markProjectComplete(project.id, !state.completed)}
            className={`btn-${state.completed ? 'ghost' : 'primary'}`}
            aria-pressed={state.completed}
          >
            {state.completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
            {state.completed ? 'Completed — mark as not done' : 'Mark project complete'}
          </button>
        </div>
      </PageHeader>

      {project.requiresOled && (
        <div className="mb-6 flex gap-3 rounded-md border border-[rgba(230,184,92,0.35)] bg-[var(--warn-soft)] p-4">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[var(--warn)]" />
          <p className="text-[0.84rem] leading-6 text-[var(--text-muted)]">
            <span className="font-medium text-[var(--text)]">Additional hardware required:</span> this project needs an SSD1306 OLED display. Not every starter kit includes one. Check your kit before starting.
          </p>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <SectionCard title="Learning outcomes" kicker="What you'll practise">
            <ul className="space-y-3">
              {project.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-[0.86rem] leading-6 text-[var(--text-muted)]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Required components" kicker="Parts">
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.components.map((c) => (
                <li key={c} className="flex gap-2 rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-3 text-[0.8rem] text-[var(--text-muted)]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--line-strong)]" />{c}
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Project guide" kicker="Build">
            <p className="text-[0.88rem] leading-7 text-[var(--text-muted)]">
              The full wiring diagram, complete Arduino code, code walkthrough, expected output, and testing steps for this project are being assembled in the project phases. The checklist and related modules below are ready to use now.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to="/resources/circuits" className="btn-ghost">Circuit reference</Link>
              <Link to="/resources/code" className="btn-ghost">Code library</Link>
              <Link to="/troubleshooting" className="btn-ghost">Troubleshooting</Link>
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Project checklist" kicker="Track progress">
            <div className="space-y-2">
              {checklistSteps.map((step) => {
                const checked = !!state.checklist?.[step.id];
                return (
                  <label key={step.id} className="flex items-center gap-3 rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-3 text-[0.82rem] text-[var(--text-muted)] hover:border-[var(--line-strong)]">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => toggleProjectStep(project.id, step.id, e.target.checked)}
                      className="h-4 w-4 accent-[var(--accent)]"
                    />
                    {step.label}
                  </label>
                );
              })}
            </div>
          </SectionCard>

          <SectionCard title="Related modules" kicker="Review first">
            <div className="space-y-2">
              {related.map((m) => (
                <Link key={m.id} to={`/modules/${m.slug}`} className="flex items-center gap-3 rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-3 no-underline hover:border-[var(--accent)] hover:no-underline">
                  <span className="font-[var(--font-mono)] text-[0.72rem] text-[var(--accent)]">{m.number}</span>
                  <span className="text-[0.82rem]">{m.title}</span>
                </Link>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Project navigation" kicker="Sequence">
            <div className="space-y-2">
              {prev && <Link to={`/projects/${prev.slug}`} className="flex items-center gap-3 rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-3 no-underline hover:border-[var(--line-strong)] hover:no-underline"><ArrowLeft size={16} /> <span className="text-[0.82rem]">{prev.number} {prev.title}</span></Link>}
              {next && <Link to={`/projects/${next.slug}`} className="flex items-center gap-3 rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-3 no-underline hover:border-[var(--line-strong)] hover:no-underline"><ArrowRight size={16} /> <span className="text-[0.82rem]">{next.number} {next.title}</span></Link>}
              <Link to="/resources/downloads" className="flex items-center gap-3 rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-3 no-underline hover:border-[var(--accent)] hover:no-underline"><ExternalLink size={16} className="text-[var(--accent)]" /> <span className="text-[0.82rem]">Official downloads</span></Link>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
