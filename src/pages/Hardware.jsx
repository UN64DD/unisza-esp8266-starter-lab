import { AlertTriangle, Cable, Cpu } from 'lucide-react';
import { PageHeader, SectionCard } from '../components/ui/PageHeader';

const parts = [
  { name: 'NodeMCU ESP8266 (ESP-12E)', qty: '1', note: 'The main board. Has built-in USB-to-serial and Wi-Fi. Handles 3.3V logic.', required: true },
  { name: 'Micro-USB data cable', qty: '1', note: 'Must be a data cable (not charge-only). Used for power and uploading code.', required: true },
  { name: 'Breadboard (400 or 830 point)', qty: '1', note: 'Lets you connect components without soldering.', required: true },
  { name: 'Jumper wires (male-male)', qty: '10+', note: 'For connections on the breadboard and to the board.', required: true },
  { name: 'LEDs (mixed colours)', qty: '5+', note: 'Red, yellow, green recommended for the traffic light project.', required: true },
  { name: 'Resistors 220-330 ohm', qty: '5+', note: 'Current-limiting resistors for LEDs. Never connect an LED without one.', required: true },
  { name: 'Push buttons (tactile)', qty: '2+', note: 'For input projects (reaction timer, buzzer, password lock).', required: true },
  { name: 'Potentiometer (10k ohm)', qty: '1', note: 'Variable resistor for analog input / brightness control.', required: true },
  { name: 'SSD1306 OLED display (I2C, 128x64)', qty: '1', note: 'Optional but needed for Projects 08-09. Check if your module is 3.3V compatible.', required: false },
  { name: 'Active buzzer (3.3V)', qty: '1', note: 'Optional for the quiz buzzer project. Confirm voltage/current before use.', required: false },
];

export default function Hardware() {
  return (
    <div>
      <PageHeader
        eyebrow="Getting Started"
        title="Hardware requirements"
        lead="You do not need much. A basic ESP8266 starter kit covers most projects. The OLED display is only needed for the last two projects."
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <SectionCard title="Parts list" kicker="What to get">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-[0.84rem]">
              <thead>
                <tr className="border-b border-[var(--line)] text-[var(--text-muted)]">
                  <th className="py-2 pr-4 font-medium">Component</th>
                  <th className="py-2 pr-4 font-medium">Qty</th>
                  <th className="py-2 pr-4 font-medium">Notes</th>
                  <th className="py-2 font-medium">Need</th>
                </tr>
              </thead>
              <tbody>
                {parts.map((p) => (
                  <tr key={p.name} className="border-b border-[var(--line)] align-top last:border-0">
                    <td className="py-3 pr-4 font-medium text-[var(--text)]">{p.name}</td>
                    <td className="py-3 pr-4 font-[var(--font-mono)] text-[0.78rem] text-[var(--text-muted)]">{p.qty}</td>
                    <td className="py-3 pr-4 leading-6 text-[var(--text-muted)]">{p.note}</td>
                    <td className="py-3">
                      <span className={`inline-flex rounded px-2 py-0.5 font-[var(--font-mono)] text-[0.68rem] ${p.required ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'bg-[rgba(255,255,255,0.04)] text-[var(--text-dim)]'}`}>
                        {p.required ? 'Required' : 'Optional'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title="About the NodeMCU" kicker="The board">
            <div className="space-y-3 text-[0.84rem] leading-7 text-[var(--text-muted)]">
              <p><span className="text-[var(--text)]">NodeMCU ESP-12E</span> is a development board built around the ESP8266 chip. It adds a USB connector, voltage regulator, and easy-to-use pins.</p>
              <p>It runs at <span className="font-[var(--font-mono)] text-[var(--text)]">3.3V</span>, has built-in Wi-Fi, and can be programmed using the Arduino IDE.</p>
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-3 text-[0.8rem] text-[var(--text-muted)]">
              <Cpu size={18} className="shrink-0 text-[var(--accent)]" />
              <span>You will see D1, D2, D5 on the board. These are NodeMCU labels; they map to internal GPIO numbers. Module 01 explains this.</span>
            </div>
          </SectionCard>

          <div className="panel border-[rgba(230,184,92,0.35)] p-5">
            <div className="mb-3 flex items-center gap-2 text-[var(--warn)]">
              <AlertTriangle size={18} />
              <p className="font-medium">Safety notes</p>
            </div>
            <ul className="space-y-2 text-[0.82rem] leading-6 text-[var(--text-muted)]">
              <li>ESP8266 GPIO pins are <span className="text-[var(--text)]">3.3V only</span>. Do not apply 5V to a GPIO pin.</li>
              <li>Always use a resistor with an LED.</li>
              <li>Do not power motors or high-current loads directly from a GPIO pin.</li>
              <li>Check your OLED module voltage before wiring VCC.</li>
            </ul>
          </div>

          <SectionCard title="USB cable check" kicker="Common issue">
            <div className="flex gap-3 text-[0.84rem] leading-7 text-[var(--text-muted)]">
              <Cable size={18} className="mt-1 shrink-0 text-[var(--accent)]" />
              <p>Many USB cables are charge-only. If your board powers on but never appears as a port, try a different cable. This is the most common setup problem.</p>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
