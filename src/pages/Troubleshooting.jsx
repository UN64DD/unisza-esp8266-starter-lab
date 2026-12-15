import { PageHeader, SectionCard } from '../components/ui/PageHeader';

const issues = [
  { error: 'Board not detected', cause: 'Charge-only cable, missing driver, or wrong port.', solution: 'Try a data cable first. Identify CH340 vs CP210x and install that driver. Check Tools > Port.', link: '/getting-started/software' },
  { error: 'COM port missing', cause: 'Driver not installed or cable problem.', solution: 'Reinstall the matching driver, reboot, and try a different USB port and cable.', link: '/troubleshooting' },
  { error: 'Upload failed', cause: 'Wrong board selected or port in use.', solution: 'Select NodeMCU 1.0 (ESP-12E), close other serial monitors, set Upload Speed 115200.', link: '/getting-started/software' },
  { error: 'Timed out waiting for packet header', cause: 'Board not in upload mode, bad cable, or wrong port.', solution: 'Hold FLASH while uploading, try a different cable, and verify the selected port.', link: '/troubleshooting' },
  { error: 'OLED display not working', cause: 'Wrong SDA/SCL wiring, address mismatch, or wrong voltage.', solution: 'Verify SDA to D2 (GPIO4), SCL to D1 (GPIO5), GND to GND, VCC to 3.3V (if module supports it). Run an I2C scanner.', link: '/modules/06-oled-i2c' },
  { error: 'Wi-Fi connection failure', cause: 'Wrong credentials, 5GHz network, or weak signal.', solution: 'ESP8266 supports 2.4GHz only. Confirm SSID/password, move closer, and print WiFi.status() in Serial.', link: '/modules/07-wifi-iot' },
];

export default function Troubleshooting() {
  return (
    <div>
      <PageHeader eyebrow="Support" title="Troubleshooting" lead="Search the common problems below. Start with the cable and driver before changing code." />
      <SectionCard title="Common errors" kicker="Knowledge base">
        <div className="space-y-3">
          {issues.map((i) => (
            <details key={i.error} className="group rounded-md border border-[var(--line)] bg-[var(--bg-inset)] p-4">
              <summary className="cursor-pointer list-none font-medium text-[var(--text)] group-open:text-[var(--accent-strong)]">
                <span className="mr-2 font-[var(--font-mono)] text-[0.72rem] text-[var(--accent)]">!</span>{i.error}
              </summary>
              <div className="mt-4 space-y-2 border-t border-[var(--line)] pt-4 text-[0.84rem] leading-6 text-[var(--text-muted)]">
                <p><span className="font-medium text-[var(--text)]">Possible cause: </span>{i.cause}</p>
                <p><span className="font-medium text-[var(--text)]">Recommended solution: </span>{i.solution}</p>
              </div>
            </details>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
