import { PageHeader, SectionCard } from '../components/ui/PageHeader';

const pins = [
  { pin: 'D0 / GPIO16', type: 'Digital', note: 'No PWM. Boots low; avoid connecting to GND during reset/flash.' },
  { pin: 'D1 / GPIO5', type: 'Digital / I2C SCL', note: 'Commonly used as SCL for I2C displays.' },
  { pin: 'D2 / GPIO4', type: 'Digital / I2C SDA', note: 'Commonly used as SDA for I2C displays.' },
  { pin: 'D3 / GPIO0', type: 'Digital', note: 'Boot mode pin. Holding LOW at reset enters flashing mode.' },
  { pin: 'D4 / GPIO2', type: 'Digital / built-in LED', note: 'Onboard LED is active-low. Boot mode pin — keep HIGH at boot.' },
  { pin: 'D5 / GPIO14', type: 'Digital / PWM', note: 'Supports PWM output.' },
  { pin: 'D6 / GPIO12', type: 'Digital / PWM', note: 'Supports PWM output.' },
  { pin: 'D7 / GPIO13', type: 'Digital / PWM', note: 'Supports PWM output.' },
  { pin: 'D8 / GPIO15', type: 'Digital / PWM', note: 'Boot mode pin. Must be LOW at boot.' },
  { pin: 'A0 / ADC', type: 'Analog input', note: 'Bare ESP8266 ADC accepts 0-1V; many NodeMCU boards add a divider for ~0-3.3V. Check YOUR board.' },
  { pin: '3V3', type: 'Power', note: '3.3V output. Do not connect 5V here.' },
  { pin: 'VIN', type: 'Power input', note: 'Feeds the onboard regulator on many NodeMCU boards. Check board specs.' },
  { pin: 'GND', type: 'Ground', note: 'Common ground is required for all external modules.' },
];

export default function PinoutReference() {
  return (
    <div>
      <PageHeader eyebrow="Resources" title="Interactive pinout reference" lead="D-pin labels on the board are not the same as GPIO numbers. Click a row in Module 01's interactive board diagram for pin details." />
      <SectionCard title="NodeMCU ESP-12E pin map" kicker="Reference">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-[0.84rem]">
            <thead>
              <tr className="border-b border-[var(--line)] text-[var(--text-muted)]">
                <th className="py-2 pr-4 font-medium">Board label</th>
                <th className="py-2 pr-4 font-medium">Type</th>
                <th className="py-2 font-medium">Notes & warnings</th>
              </tr>
            </thead>
            <tbody>
              {pins.map((p) => (
                <tr key={p.pin} className="border-b border-[var(--line)] align-top last:border-0">
                  <td className="py-3 pr-4 font-[var(--font-mono)] text-[0.78rem] text-[var(--accent)]">{p.pin}</td>
                  <td className="py-3 pr-4 text-[var(--text-muted)]">{p.type}</td>
                  <td className="py-3 text-[0.8rem] leading-6 text-[var(--text-muted)]">{p.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
      <div className="mt-6 rounded-md border border-[rgba(230,184,92,0.35)] bg-[var(--warn-soft)] p-4 text-[0.84rem] leading-7 text-[var(--text-muted)]">
        <span className="font-medium text-[var(--text)]">Voltage reminder:</span> all GPIO pins use 3.3V logic and are not 5V tolerant. For 5V external signals, use a logic-level shifter or divider.
      </div>
    </div>
  );
}
