import { PageHeader, SectionCard } from '../components/ui/PageHeader'

export default function Assessment() {
  return (
    <div>
      <PageHeader
        eyebrow="Support"
        title="Final assessment"
        lead="A short check of what you learned across the seven modules."
      />
      <SectionCard title="Assessment" kicker="Coming in Phase 7">
        <p className="text-[0.88rem] leading-7 text-[var(--text-muted)]">
          The scored multiple-choice assessment is added in Phase 7. It will cover ESP8266 fundamentals, GPIO, Arduino programming, digital and analog signals, PWM, I2C/OLED, Wi-Fi, HTTP, and IoT basics.
        </p>
      </SectionCard>
    </div>
  )
}
