import { PageHeader, SectionCard } from '../components/ui/PageHeader';

const downloads = [
  { name: 'Arduino IDE 2', desc: 'Official installer for Windows, macOS, and Linux.', href: 'https://www.arduino.cc/en/software/' },
  { name: 'CH340 / CH341 driver', desc: 'For boards using the CH340 USB-to-serial chip.', href: 'https://www.wch-ic.com/downloads/CH341SER_EXE.html' },
  { name: 'CP210x drivers', desc: 'For boards using Silicon Labs CP210x USB-to-serial chips.', href: 'https://www.silabs.com/developers/usb-to-uart-bridge-vcp-drivers' },
  { name: 'ESP8266 Arduino Core', desc: 'Board package source, installation docs, and examples.', href: 'https://github.com/esp8266/Arduino' },
  { name: 'Adafruit SSD1306 library', desc: 'OLED display driver for SSD1306 screens.', href: 'https://github.com/adafruit/Adafruit_SSD1306' },
  { name: 'Adafruit GFX library', desc: 'Core graphics library used by SSD1306.', href: 'https://github.com/adafruit/Adafruit-GFX-Library' },
];

export default function Downloads() {
  return (
    <div>
      <PageHeader eyebrow="Resources" title="Software downloads" lead="Use official sources wherever possible. Each link opens an external website." />
      <div className="grid gap-4 sm:grid-cols-2">
        {downloads.map((d) => (
          <a key={d.name} href={d.href} target="_blank" rel="noopener noreferrer" className="panel block p-5 no-underline hover:border-[var(--accent)] hover:no-underline">
            <p className="font-medium text-[var(--text)]">{d.name}</p>
            <p className="mt-2 text-[0.82rem] leading-6 text-[var(--text-muted)]">{d.desc}</p>
            <p className="mt-3 font-[var(--font-mono)] text-[0.7rem] text-[var(--accent)]">Official source ?</p>
          </a>
        ))}
      </div>
      <SectionCard className="mt-6" title="Driver selection" kicker="Important">
        <p className="text-[0.86rem] leading-7 text-[var(--text-muted)]">CH340 and CP210x are alternative chips. Identify the chip on your board and install only the matching driver. See the <a href="#/getting-started/software">setup wizard</a> for guidance.</p>
      </SectionCard>
    </div>
  );
}
