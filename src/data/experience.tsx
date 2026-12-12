import type React from 'react';

export interface ExperienceItem {
  title: string;
  company?: string;
  institution?: string;
  period: string;
  description: React.ReactNode[];
}

export const experiences: ExperienceItem[] = [
  {
    title: 'Senior Unity Game Developer',
    company: 'DraftKings',
    period: '2025 – Present',
    description: [
      <>Built <strong>Doorways</strong> from scratch and owned client-side engineering from concept to release.</>,
      <>Helped design the game development process and integrated AI agents into engineering workflows. These changes contributed to a <strong>12× improvement in engineering efficiency</strong> and shortened development cycles from four months to one.</>,
      <>As a founding member of the Unity group, helped grow it from <strong>3 developers to 15 engineers across 5 teams</strong>.</>,
      <>Designed a Unity curriculum and mentored <strong>4 frontend engineers</strong> as they transitioned to game development and shipped their first games.</>,
      <>Conducted about <strong>30 technical architecture interviews</strong> and helped make hiring decisions.</>,
      <><strong>AI &amp; Development Tooling:</strong> Claude Code, OpenAI Codex, Cursor, Unity CLI, and Unity MCP.</>
    ]
  },
  {
    title: 'Unity Game Developer',
    company: 'SciPlay',
    period: '2023 – 2025',
    description: [
      <>Built features including Battle Pass and loyalty programs that generated <strong>over $20M in annual revenue</strong>.</>,
      <>Designed and implemented gameplay features for QuickHit Slots, a <strong>social casino game</strong>.</>,
      'Worked on an 11-person Agile team with product managers, designers, animators, backend engineers, and QA engineers.'
    ]
  },
  {
    title: 'Unity Developer',
    company: 'Resonai',
    period: '2022 – 2023',
    description: [
      <>Built and maintained 3D navigation, AR maintenance, and IoT applications for <strong>WebGL, Android, and iOS</strong>.</>,
      <>Developed features across Unity clients, web interfaces, and backend services using <strong>Vue.js, JavaScript, Java, and Python</strong>.</>
    ]
  },
  {
    title: 'Freelance Unity Developer & Consultant',
    company: 'Self-Employed',
    period: '2021 – Present',
    description: [
      <>Worked with a CEO and engineering team to <strong>triple application frame rates</strong> in VR and establish design patterns and coding standards.</>,
      'Built a Snapchat-inspired AR camera app for iOS using AR Foundation and OpenCV for Unity.',
      "Used Resonai's SDK to build an interactive WebGL AR experience in Safra Square, Jerusalem, and developed tools to optimize its performance.",
      'Created interactive 2D applications for phones, tablets, and desktops.'
    ]
  },
  {
    title: 'Research Assistant & Lecturer',
    company: 'The Hebrew University of Jerusalem',
    period: '2021 – 2022',
    description: [
      'Researched redirected walking, combining virtual reality and artificial intelligence under the supervision of Prof. Yair Bartal.',
      'Taught VR game and application development in Unity and guided teams of programmers, designers, and musicians through their VR projects.'
    ]
  },
  {
    title: 'Unity Developer',
    company: 'Insomnia',
    period: '2020 – 2021',
    description: [
      'Independently developed VR and AR applications from concept to delivery.',
      'Integrated Hebrew and English speech recognition and text-to-speech services using Google Cloud and Azure.',
      'Built and deployed applications for Oculus Go, Quest, Quest 2, and Rift using AR Foundation, Oculus SDK, and VRTK.'
    ]
  }
];
