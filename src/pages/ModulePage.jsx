import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { PageHeader, SectionCard } from '../components/ui/PageHeader';
import { useProgress } from '../hooks/useProgress';
import { modules, getModuleBySlug } from '../data/modules';
import NotFound from './NotFound';

export default function ModulePage() {
  const { slug } = useParams();
  const module = getModuleBySlug(slug);
  const { progress, markModuleComplete } = useProgress();

  if (!module) return <NotFound />;

  const done = !!progress.modules[module.id]?.completed;
  const idx = modules.findIndex((m) => m.id === module.id);
  const prev = modules[idx - 1];
  const next = modules[idx + 1];

  return (
    <div>
      <PageHeader
        eyebrow={`Module ${module.number} / 07`}
        title={module.title}
        lead={module.subtitle}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] px-3 py-1.5 font-[var(--font-mono)] text-[0.72rem] text-[var(--text-muted)]"><Clock size={13} /> {module.duration}</span>
          <button
            onClick={() => markModuleComplete(module.id, !done)}
            className={`btn-${done ? 'ghost' : 'primary'}`}
            aria-pressed={done}
          >
            {done ? <CheckCircle2 size={16} /> : <Circle size={16} />}
            {done ? 'Completed — mark as not done' : 'Mark module complete'}
          </button>
        </div>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <SectionCard title="Learning objectives" kicker="By the end of this module">
            <p className="text-[0.9rem] leading-7 text-[var(--text-muted)]">This module follows the LEARN → EXPLORE → PRACTICE → TEST → BUILD pattern. The complete interactive lesson for this module is being assembled in the next phases.</p>
            <ul className="mt-5 space-y-3">
              {module.objectives.map((o) => (
                <li key={o} className="flex gap-3 text-[0.86rem] leading-6 text-[var(--text-muted)]">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Topics in this module" kicker="Coverage">
            <div className="flex flex-wrap gap-2">
              {module.topics.map((t) => (
                <span key={t} className="rounded-md border border-[var(--line)] bg-[var(--bg-inset)] px-3 py-1.5 font-[var(--font-mono)] text-[0.72rem] text-[var(--text-muted)]">{t}</span>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Lesson navigation" kicker="Sequence">
            <div className="space-y-2">
              {prev && (
                <Link to={`/modules/${prev.slug}`} className="flex items-center gap-3 rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-3 no-underline hover:border-[var(--line-strong)] hover:no-underline">
                  <ArrowLeft size={16} className="text-[var(--text-dim)]" />
                  <span className="text-[0.82rem]"><span className="font-[var(--font-mono)] text-[var(--accent)]">{prev.number}</span> {prev.title}</span>
                </Link>
              )}
              {next && (
                <Link to={`/modules/${next.slug}`} className="flex items-center gap-3 rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-3 no-underline hover:border-[var(--line-strong)] hover:no-underline">
                  <ArrowRight size={16} className="text-[var(--text-dim)]" />
                  <span className="text-[0.82rem]"><span className="font-[var(--font-mono)] text-[var(--accent)]">{next.number}</span> {next.title}</span>
                </Link>
              )}
              <Link to="/projects" className="flex items-center gap-3 rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-3 no-underline hover:border-[var(--accent)] hover:no-underline">
                <ArrowRight size={16} className="text-[var(--accent)]" />
                <span className="text-[0.82rem]">Browse the Project Library</span>
              </Link>
            </div>
          </SectionCard>
          <SectionCard title="Completion checklist" kicker="Before you move on">
            <ul className="space-y-2 text-[0.8rem] text-[var(--text-muted)]">
              <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--line-strong)]" />I can explain the concept in my own words.</li>
              <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--line-strong)]" />I tried the interactive activity.</li>
              <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--line-strong)]" />I answered the knowledge checkpoint.</li>
              <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--line-strong)]" />I know which project uses this concept.</li>
            </ul>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
