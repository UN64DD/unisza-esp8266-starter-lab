import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Cpu, FlaskConical, RotateCcw, Target } from 'lucide-react';
import { PageHeader, StatCard, SectionCard } from '../components/ui/PageHeader';
import ProgressBar from '../components/ui/ProgressBar';
import { useProgress } from '../hooks/useProgress';
import { modules } from '../data/modules';
import { projects } from '../data/projects';
import { countCompletedModules, countCompletedProjects, overallPercent } from '../utils/progress';

export default function Dashboard() {
  const { progress, resetProgress } = useProgress();
  const modulesDone = countCompletedModules(progress);
  const projectsDone = countCompletedProjects(progress);
  const percent = overallPercent(progress, modules.length, projects.length);

  const nextModule = modules.find((m) => !progress.modules[m.id]?.completed);
  const nextProject = projects.find((p) => !progress.projects[p.id]?.completed);
  const continueTarget = nextModule
    ? { label: `Continue: ${nextModule.number} ${nextModule.title}`, path: `/modules/${nextModule.slug}`, note: 'Next module in sequence' }
    : nextProject
      ? { label: `Continue: ${nextProject.title}`, path: `/projects/${nextProject.slug}`, note: 'Modules complete. Move to projects.' }
      : { label: 'Take the final assessment', path: '/assessment', note: 'All modules and projects marked complete' };

  return (
    <div>
      <PageHeader
        eyebrow="Dashboard"
        title="Build real things with the ESP8266."
        lead="ESP8266 Starter Lab is a hands-on path from first plug-in to a working IoT project. Learn the concepts, try the simulators, then build on real hardware."
      >
        <div className="flex flex-wrap gap-3">
          <Link to={continueTarget.path} className="btn-primary">
            {continueTarget.label} <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/getting-started/introduction" className="btn-ghost">
            Start from the beginning
          </Link>
        </div>
      </PageHeader>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Overall progress" value={`${percent}%`} note={`${modulesDone + projectsDone} of ${modules.length + projects.length} items complete`} icon={<Target size={20} />} />
        <StatCard label="Modules" value={`${modulesDone} / ${modules.length}`} note={nextModule ? `Next: ${nextModule.number} ${nextModule.title}` : 'All modules complete'} icon={<BookOpen size={20} />} />
        <StatCard label="Projects" value={`${projectsDone} / ${projects.length}`} note={nextProject ? `Next: ${nextProject.title}` : 'All projects complete'} icon={<FlaskConical size={20} />} />
        <StatCard label="Assessment" value={progress.assessment?.completed ? `${progress.assessment.score}/${progress.assessment.total}` : 'Not taken'} note={progress.assessment?.completed ? 'Score saved in this browser' : 'Take it after the modules'} icon={<CheckCircle2 size={20} />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <SectionCard title="Your learning path" kicker="Modules">
          <div className="space-y-3">
            {modules.map((m) => {
              const done = !!progress.modules[m.id]?.completed;
              const score = progress.modules[m.id]?.quizScore;
              const total = progress.modules[m.id]?.quizTotal;
              return (
                <Link
                  key={m.id}
                  to={`/modules/${m.slug}`}
                  className="group flex items-start gap-4 rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-4 no-underline transition-colors hover:border-[var(--line-strong)] hover:no-underline"
                >
                  <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded border font-[var(--font-mono)] text-[0.72rem] ${done ? 'border-[rgba(108,196,154,0.4)] bg-[var(--ok-soft)] text-[var(--ok)]' : 'border-[var(--line)] text-[var(--text-muted)]'}`}>
                    {done ? <CheckCircle2 size={16} /> : m.number}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="font-medium text-[var(--text)] group-hover:text-[var(--accent-strong)]">{m.title}</p>
                      <span className="inline-flex items-center gap-1 font-[var(--font-mono)] text-[0.68rem] text-[var(--text-dim)]"><Clock size={12} /> {m.duration}</span>
                      {score != null && <span className="font-[var(--font-mono)] text-[0.68rem] text-[var(--text-dim)]">Quiz {score}/{total}</span>}
                    </div>
                    <p className="mt-1 text-[0.82rem] leading-6 text-[var(--text-muted)]">{m.subtitle}</p>
                  </div>
                  <ArrowRight size={16} className="mt-1 shrink-0 text-[var(--text-dim)] group-hover:text-[var(--accent)]" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title="Where you are" kicker="Status">
            <div className="space-y-4">
              <ProgressBar value={modulesDone} max={modules.length} label="Modules completed" />
              <ProgressBar value={projectsDone} max={projects.length} label="Projects completed" />
              <div className="rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-4">
                <p className="text-[0.82rem] text-[var(--text-muted)]">
                  <span className="font-medium text-[var(--text)]">Up next: </span>
                  {continueTarget.note}.
                </p>
                <Link to={continueTarget.path} className="mt-3 inline-flex items-center gap-2 text-[0.82rem] font-medium text-[var(--accent)] hover:text-[var(--accent-strong)]">
                  {continueTarget.label} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="What you'll need" kicker="Quick start">
            <ul className="space-y-3 text-[0.84rem] text-[var(--text-muted)]">
              <li className="flex gap-3"><Cpu size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" /><span>A NodeMCU ESP8266 board (ESP-12E) and a micro-USB data cable.</span></li>
              <li className="flex gap-3"><BookOpen size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" /><span>Arduino IDE 2 and the correct USB driver for your board's chip.</span></li>
              <li className="flex gap-3"><FlaskConical size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" /><span>A few basic parts: LEDs, resistors, a push button, and optionally an SSD1306 OLED.</span></li>
            </ul>
            <Link to="/getting-started/hardware" className="mt-4 inline-flex items-center gap-2 text-[0.82rem] font-medium text-[var(--accent)] hover:text-[var(--accent-strong)]">
              See the full hardware list <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </SectionCard>

          <div className="panel p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.84rem] font-medium text-[var(--text)]">Reset progress</p>
                <p className="mt-1 text-[0.76rem] leading-5 text-[var(--text-muted)]">Clears module, project, quiz, and checklist data stored in this browser.</p>
              </div>
              <button
                onClick={() => { if (window.confirm('Reset all saved progress in this browser? This cannot be undone.')) resetProgress(); }}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] px-3 py-2 text-[0.75rem] text-[var(--text-muted)] hover:border-[var(--danger)] hover:text-[var(--danger)]"
              >
                <RotateCcw size={14} /> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
