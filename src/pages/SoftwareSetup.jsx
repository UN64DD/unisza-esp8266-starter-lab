import { Link } from 'react-router-dom';
import { Check, CheckCircle2, Circle, ExternalLink, Info, Usb } from 'lucide-react';
import { PageHeader, SectionCard } from '../components/ui/PageHeader';
import ProgressBar from '../components/ui/ProgressBar';
import { useProgress } from '../hooks/useProgress';

const steps = [
  {
    id: 'ide',
    title: 'Install Arduino IDE 2',
    detail: 'Download Arduino IDE 2 for your operating system and complete the installer.',
    link: { label: 'Arduino IDE (official)', href: 'https://www.arduino.cc/en/software/' },
  },
  {
    id: 'chip',
    title: 'Identify your USB-to-serial chip',
    detail: 'Look closely at the small chip near the USB port: CH340/CH341 or CP210x. Install only the driver for that chip. Many NodeMCU clones use CH340.',
    options: [
      { label: 'I have a CH340 / CH341', href: 'https://www.wch-ic.com/downloads/CH341SER_EXE.html', note: 'Windows driver from WCH. Other OS options are on the same page.' },
      { label: 'I have a CP210x', href: 'https://www.silabs.com/developers/usb-to-uart-bridge-vcp-drivers', note: 'Official Silicon Labs driver page.' },
    ],
  },
  {
    id: 'port',
    title: 'Verify the COM port',
    detail: 'Plug in the board with a data cable. In Arduino IDE, check Tools > Port. If no port appears, try another cable before reinstalling drivers.',
  },
  {
    id: 'boards',
    title: 'Install the ESP8266 board package',
    detail: 'In Arduino IDE, open Tools > Board > Boards Manager, search for "esp8266", and install the package by ESP8266 Community.',
    link: { label: 'ESP8266 Arduino Core (source & docs)', href: 'https://github.com/esp8266/Arduino' },
  },
  {
    id: 'config',
    title: 'Select board settings',
    detail: 'Go to Tools > Board > ESP8266 Boards > NodeMCU 1.0 (ESP-12E Module). Set Upload Speed to 115200 and CPU Frequency to 80 MHz.',
  },
  {
    id: 'upload',
    title: 'Upload a first sketch',
    detail: 'Open File > Examples > 01.Basics > Blink. Click Upload. Wait for "Done uploading". If it fails, see Troubleshooting.',
  },
];

export default function SoftwareSetup() {
  const { progress, setSetupStep } = useProgress();
  const doneCount = steps.filter((s) => progress.setup[s.id]).length;

  const toggle = (id, value) => setSetupStep(id, value);

  return (
    <div>
      <PageHeader
        eyebrow="Getting Started"
        title="Software & drivers"
        lead="Install only what your board needs. Follow the steps in order, and check each one off as you go. Your progress is saved in this browser."
      >
        <div className="panel p-4 sm:max-w-xl">
          <ProgressBar value={doneCount} max={steps.length} label="Setup checklist" />
        </div>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          {steps.map((s, idx) => {
            const done = !!progress.setup[s.id];
            return (
              <section key={s.id} className={`panel p-5 transition-colors ${done ? 'border-[rgba(108,196,154,0.35)]' : ''}`}>
                <div className="flex items-start gap-4">
                  <button
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors ${done ? 'border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--ok)]' : 'border-[var(--line-strong)] text-[var(--text-dim)] hover:border-[var(--accent)] hover:text-[var(--accent)]'}`}
                    onClick={() => toggle(s.id, !done)}
                    aria-pressed={done}
                    aria-label={`Mark step ${idx + 1} as ${done ? 'not done' : 'done'}`}
                  >
                    {done ? <Check size={18} /> : <Circle size={16} />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-[var(--font-mono)] text-[0.72rem] text-[var(--accent)]">{String(idx + 1).padStart(2, '0')}</span>
                      <h2 className={`text-[1rem] font-semibold ${done ? 'text-[var(--text-muted)]' : ''}`}>{s.title}</h2>
                    </div>
                    <p className="mt-2 text-[0.86rem] leading-7 text-[var(--text-muted)]">{s.detail}</p>

                    {s.link && (
                      <a className="mt-3 inline-flex items-center gap-2 text-[0.82rem] font-medium text-[var(--accent)] hover:text-[var(--accent-strong)]" href={s.link.href} target="_blank" rel="noopener noreferrer">
                        {s.link.label} <ExternalLink size={13} /> <span className="text-[var(--text-dim)]">opens external site</span>
                      </a>
                    )}

                    {s.options && (
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {s.options.map((o) => (
                          <a key={o.href} href={o.href} target="_blank" rel="noopener noreferrer" className="rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-3 no-underline hover:border-[var(--accent)] hover:no-underline">
                            <span className="flex items-center gap-2 text-[0.82rem] font-medium text-[var(--accent)]">{o.label} <ExternalLink size={12} /></span>
                            <span className="mt-1 block text-[0.76rem] leading-5 text-[var(--text-muted)]">{o.note}</span>
                          </a>
                        ))}
                      </div>
                    )}

                    {s.id === 'upload' && (
                      <div className="mt-3 flex items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-3 text-[0.8rem] text-[var(--text-muted)]">
                        <Info size={16} className="shrink-0 text-[var(--accent)]" />
                        Success looks like: "Sketch uses ... bytes" then "Done uploading".
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <div className="space-y-6">
          <SectionCard title="Chip identification" kicker="Driver guide">
            <div className="flex gap-3">
              <Usb size={18} className="mt-0.5 shrink-0 text-[var(--accent)]" />
              <p className="text-[0.84rem] leading-7 text-[var(--text-muted)]">
                CH340 and CP210x are <span className="text-[var(--text)]">alternative</span> USB-to-serial chips. Install one driver, the one that matches your board. Installing both is unnecessary.
              </p>
            </div>
            <div className="mt-4 grid gap-2">
              <div className="panel-inset p-3 text-[0.78rem] leading-6 text-[var(--text-muted)]">
                <span className="font-medium text-[var(--text)]">CH340 / CH341:</span> common on low-cost NodeMCU boards. Often marked "CH340G" near USB.
              </div>
              <div className="panel-inset p-3 text-[0.78rem] leading-6 text-[var(--text-muted)]">
                <span className="font-medium text-[var(--text)]">CP210x:</span> common on official or higher-quality boards. Often marked "CP2102".
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Having trouble?" kicker="Next steps">
            <p className="text-[0.84rem] leading-7 text-[var(--text-muted)]">
              The troubleshooting page covers board not detected, missing COM port, and upload timeouts.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <Link to="/troubleshooting" className="btn-primary justify-center">Open troubleshooting</Link>
              <Link to="/resources/downloads" className="btn-ghost justify-center">All official downloads</Link>
            </div>
          </SectionCard>

          {doneCount === steps.length && (
            <div className="panel border-[rgba(108,196,154,0.4)] bg-[var(--ok-soft)] p-5">
              <p className="flex items-center gap-2 font-medium text-[var(--ok)]"><CheckCircle2 size={18} /> Setup complete.</p>
              <p className="mt-2 text-[0.82rem] leading-6 text-[var(--text-muted)]">You are ready for Module 01 and the first hands-on exercises.</p>
              <Link to="/modules/01-fundamentals" className="mt-3 inline-flex items-center gap-2 text-[0.82rem] font-medium text-[var(--accent)] hover:text-[var(--accent-strong)]">Go to Module 01 ?</Link>
            </div>
          )}

          <div className="panel p-4">
            <button
              onClick={() => { if (window.confirm('Reset all saved setup checkboxes?')) { steps.forEach((s) => setSetupStep(s.id, false)); } }}
              className="text-[0.78rem] text-[var(--text-muted)] underline underline-offset-4 hover:text-[var(--danger)]"
            >
              Clear setup checkboxes
            </button>
            <p className="mt-2 text-[0.72rem] leading-5 text-[var(--text-dim)]">Progress auto-saves. Use the dashboard to reset everything.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
