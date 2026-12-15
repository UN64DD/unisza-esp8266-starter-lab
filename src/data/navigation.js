export const navSections = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
    ],
  },
  {
    label: 'Getting Started',
    items: [
      { label: 'Introduction', path: '/getting-started/introduction', icon: 'BookOpen' },
      { label: 'Hardware Requirements', path: '/getting-started/hardware', icon: 'Cpu' },
      { label: 'Software & Drivers', path: '/getting-started/software', icon: 'Download' },
    ],
  },
  {
    label: 'Learning Modules',
    items: [
      { label: '01. ESP8266 Fundamentals', path: '/modules/01-fundamentals', icon: 'CircuitBoard', moduleId: 'm1' },
      { label: '02. Environment Setup', path: '/modules/02-setup', icon: 'Settings2', moduleId: 'm2' },
      { label: '03. Programming Fundamentals', path: '/modules/03-programming', icon: 'Code2', moduleId: 'm3' },
      { label: '04. Digital Input & Output', path: '/modules/04-digital-io', icon: 'ToggleRight', moduleId: 'm4' },
      { label: '05. Analog Input & PWM', path: '/modules/05-analog-pwm', icon: 'Gauge', moduleId: 'm5' },
      { label: '06. OLED & I2C', path: '/modules/06-oled-i2c', icon: 'Monitor', moduleId: 'm6' },
      { label: '07. Wi-Fi & IoT', path: '/modules/07-wifi-iot', icon: 'Wifi', moduleId: 'm7' },
    ],
  },
  {
    label: 'Project Library',
    items: [
      { label: 'Project 01 – Wi-Fi LED', path: '/projects/01-wifi-led', icon: 'Lightbulb', projectId: 'p1' },
      { label: 'Project 02 – Traffic Light', path: '/projects/02-traffic-light', icon: 'TrafficCone', projectId: 'p2' },
      { label: 'Project 03 – Reaction Timer', path: '/projects/03-reaction-timer', icon: 'Timer', projectId: 'p3' },
      { label: 'Project 04 – Quiz Buzzer', path: '/projects/04-quiz-buzzer', icon: 'CircleDot', projectId: 'p4' },
      { label: 'Project 05 – Brightness', path: '/projects/05-brightness', icon: 'SunDim', projectId: 'p5' },
      { label: 'Project 06 – Binary Counter', path: '/projects/06-binary-counter', icon: 'Binary', projectId: 'p6' },
      { label: 'Project 07 – Password Lock', path: '/projects/07-password-lock', icon: 'Lock', projectId: 'p7' },
      { label: 'Project 08 – OLED Display', path: '/projects/08-oled-display', icon: 'ScreenShare', projectId: 'p8' },
      { label: 'Project 09 – IoT Dashboard', path: '/projects/09-iot-dashboard', icon: 'LayoutGrid', projectId: 'p9' },
    ],
  },
  {
    label: 'Resources',
    items: [
      { label: 'Interactive Pinout', path: '/resources/pinout', icon: 'Map' },
      { label: 'Code Library', path: '/resources/code', icon: 'FileCode2' },
      { label: 'Circuit Diagrams', path: '/resources/circuits', icon: 'GitBranch' },
      { label: 'Software Downloads', path: '/resources/downloads', icon: 'Package' },
    ],
  },
  {
    label: 'Support',
    items: [
      { label: 'Troubleshooting', path: '/troubleshooting', icon: 'Wrench' },
      { label: 'Final Assessment', path: '/assessment', icon: 'GraduationCap' },
    ],
  },
];

export const allNavItems = navSections.flatMap((s) => s.items);
