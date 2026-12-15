import { PageHeader, SectionCard } from '../components/ui/PageHeader';

const topics = [
  { title: 'Blink', desc: 'Turn a built-in LED on and off, using delay().', code: 'void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(LED_BUILTIN, HIGH);\n  delay(500);\n  digitalWrite(LED_BUILTIN, LOW);\n  delay(500);\n}' },
  { title: 'Serial output', desc: 'Print values to the Serial Monitor for debugging.', code: 'void setup() { Serial.begin(115200); }\n\nvoid loop() {\n  Serial.println("Hello from ESP8266");\n  delay(1000);\n}' },
  { title: 'Digital input with pull-up', desc: 'Read a button connected between a GPIO and GND.', code: 'const int buttonPin = D3;\n\nvoid setup() {\n  pinMode(buttonPin, INPUT_PULLUP);\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  Serial.println(digitalRead(buttonPin));\n  delay(200);\n}' },
  { title: 'PWM brightness', desc: 'Fade an LED with analogWrite() on a PWM-capable pin.', code: 'const int ledPin = D4;\n\nvoid setup() { pinMode(ledPin, OUTPUT); }\n\nvoid loop() {\n  for (int v = 0; v <= 1023; v += 32) {\n    analogWrite(ledPin, v);\n    delay(20);\n  }\n}' },
  { title: 'I2C scanner', desc: 'Find the address of an OLED display or other I2C device.', code: '#include <Wire.h>\n\nvoid setup() {\n  Wire.begin(D2, D1); // SDA, SCL\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  byte error, address;\n  for (address = 1; address < 127; address++) {\n    Wire.beginTransmission(address);\n    error = Wire.endTransmission();\n    if (error == 0) {\n      Serial.print("I2C device at 0x");\n      Serial.println(address, HEX);\n    }\n  }\n  delay(5000);\n}' },
];

export default function CodeLibrary() {
  return (
    <div>
      <PageHeader eyebrow="Resources" title="Code library" lead="Small, reusable Arduino sketches you can copy into the IDE and adapt." />
      <div className="space-y-4">
        {topics.map((t) => (
          <SectionCard key={t.title} title={t.title} kicker="Example">
            <p className="mb-4 text-[0.84rem] leading-6 text-[var(--text-muted)]">{t.desc}</p>
            <pre className="panel-inset overflow-x-auto p-4 font-[var(--font-mono)] text-[0.75rem] leading-6 text-[var(--text)]"><code>{t.code}</code></pre>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}
