import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Cpu, Zap } from 'lucide-react';
import { PageHeader, SectionCard } from '../components/ui/PageHeader';

export default function Introduction() {
  return (
    <div>
      <PageHeader
        eyebrow="Getting Started"
        title="What this lab is about"
        lead="This lab teaches you how to go from a bare ESP8266 board to working IoT projects. You will learn the hardware, the code, and the wiring — then build real things."
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <SectionCard title="Who this is for" kicker="Audience">
            <p className="text-[0.92rem] leading-7 text-[var(--text-muted)]">
              This is written for university CS and Software Engineering students who are new to microcontrollers.
              You do not need electronics experience. If you can write basic code and use a computer, you have enough to start.
            </p>
          </SectionCard>

          <SectionCard title="What you will learn" kicker="Outcomes">
            <ul className="space-y-3 text-[0.88rem] text-[var(--text-muted)]">
              {[
                'How the ESP8266 NodeMCU board works and what its pins do.',
                'How to install Arduino IDE, drivers, and the ESP8266 board package.',
                'How to write Arduino C++ programs that read inputs and control outputs.',
                'How to use sensors, LEDs, buttons, potentiometers, and an OLED display.',
                'How to connect the ESP8266 to Wi-Fi and build a simple web-controlled device.',
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span className="leading-7">{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="How to use this lab" kicker="Approach">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { icon: BookOpen, title: 'Learn', text: 'Read a short explanation of the concept, with diagrams and examples.' },
                { icon: Zap, title: 'Try it', text: 'Use the simulators and exercises to see how it behaves before touching hardware.' },
                { icon: Cpu, title: 'Build it', text: 'Wire the real circuit and upload the code to your ESP8266.' },
              ].map((c) => (
                <div key={c.title} className="rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-4">
                  <c.icon size={18} className="mb-3 text-[var(--accent)]" />
                  <p className="font-medium text-[var(--text)]">{c.title}</p>
                  <p className="mt-2 text-[0.8rem] leading-6 text-[var(--text-muted)]">{c.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Before you begin" kicker="Checklist">
            <ul className="space-y-3 text-[0.84rem] text-[var(--text-muted)]">
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--line-strong)]" />You have a NodeMCU ESP8266 board and a USB data cable.</li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--line-strong)]" />You have a computer where you can install software.</li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--line-strong)]" />You are ready to learn by experimenting (mistakes are part of it).</li>
            </ul>
            <div className="mt-5 flex flex-col gap-2">
              <Link to="/getting-started/hardware" className="btn-primary justify-center">See hardware requirements <ArrowRight size={16} /></Link>
              <Link to="/modules/01-fundamentals" className="btn-ghost justify-center">Jump to Module 01</Link>
            </div>
          </SectionCard>

          <div className="panel p-5">
            <p className="label-mono mb-2 text-[var(--accent)]">A note on safety</p>
            <p className="text-[0.84rem] leading-7 text-[var(--text-muted)]">
              The ESP8266 runs on 3.3V logic. Never feed 5V directly into a GPIO pin. The lessons will call out voltage and wiring warnings wherever they matter.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
