import { PageHeader, SectionCard } from '../components/ui/PageHeader';

const diagrams = [
  { title: 'LED + resistor', desc: 'GPIO to resistor to LED to GND. Always include a current-limiting resistor (220-330 ohm).' },
  { title: 'Button with INPUT_PULLUP', desc: 'One side of button to GPIO, other side to GND. No external resistor needed when using INPUT_PULLUP.' },
  { title: 'Potentiometer', desc: 'One outer pin to 3.3V, other outer pin to GND, middle pin to an ADC-capable analog input.' },
  { title: 'I2C OLED', desc: 'SDA to D2 / GPIO4, SCL to D1 / GPIO5, GND to GND, VCC to 3.3V (subject to module specs).' },
];

export default function CircuitDiagrams() {
  return (
    <div>
      <PageHeader eyebrow="Resources" title="Circuit diagrams" lead="Quick wiring references. Detailed, clickable diagrams appear inside each lesson and project." />
      <div className="grid gap-4 sm:grid-cols-2">
        {diagrams.map((d) => (
          <SectionCard key={d.title} title={d.title}>
            <p className="text-[0.84rem] leading-7 text-[var(--text-muted)]">{d.desc}</p>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}
