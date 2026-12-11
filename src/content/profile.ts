import testflowLogo from "../assets/logos/testflow-logo.webp";
import oauLogo from "../assets/logos/oau-logo.webp";
import nacosLogo from "../assets/logos/nacos-logo.webp";

export type SocialKind = "whatsapp" | "x" | "tiktok";
export const movementLink = "https://chat.whatsapp.com/C5sAM2LbgA271vkAxaj65W";

export type Social = { kind: SocialKind; label: string; url: string };

export const home = {
  greeting: "Welcome to my corner on the internet :)",
  tileLabel: "Edison",
  tileHoverLabel: "Read about me",
  bio: "Hey there! I'm Edison, but most people call me Eddyrus. I study Software Engineering at OAU, run Eddyrus Media, a campus news channel with over 21,700 followers, built TestFlow for 6,000+ students, and serve as a class rep.",
};

export const socials: Social[] = [
  { kind: "whatsapp", label: "WhatsApp", url: "https://wa.me/2349136905496" },
  { kind: "x", label: "X", url: "https://x.com/Eddyrusowa" },
  { kind: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@edisax" },
];

export const footerNote = "All rights reserved";

export type Stat = { value: string; label: string };
export type Role = { title: string; place: string; note: string; logo?: string };

export const profile = {
  name: "Owa Edison Olaniyi",
  alias: "Eddyrus",
  tagline: "Student leader, digital entrepreneur and community builder.",
  quote: "Leadership is not about being heard above everyone else. It is about making sure everyone has a voice.",
  intro:
    "I'm a Part 2 Software Engineering student at Obafemi Awolowo University. I build platforms that get the right information to students, and I represent the people I serve.",
  stats: [
    { value: "21,700+", label: "followers on my first WhatsApp channel" },
    { value: "6,200+", label: "on the rebuilt channel" },
    { value: "6,000+", label: "students on TestFlow" },
  ] satisfies Stat[],
  roles: [
    {
      title: "Founder",
      place: "Eddyrus Media",
      note: "Campus news for OAU students: academics, announcements, events and opportunities.",
    },
    {
      title: "CEO and Founder",
      place: "TestFlow",
      note: "A CBT practice platform that helps students prepare for exams.",
      logo: testflowLogo,
    },
    {
      title: "Publicity team",
      place: "Campus publicity",
      note: "Getting student activities and union updates out to everyone.",
    },
    {
      title: "Class Representative",
      place: "Software Engineering, OAU",
      note: "Listening to classmates and carrying their concerns to the right people.",
      logo: oauLogo,
    },
  ] satisfies Role[],
  closing: "Not just a promise. Experience.",
} as const;

export const logos = { testflow: testflowLogo, oau: oauLogo, nacos: nacosLogo };

export type Slide = { kind: "testflow" | "media"; caption: string };
export type Service = { icon: "media" | "testflow" | "nacos" | "rep"; title: string; note: string };

// The "Read about me" page, laid out like pixelwrld.co's collab page.
export const about = {
  headline:
    "I'm Edison, but most people call me Eddyrus. I build platforms that get the right information to students, and I make sure every voice is heard.",
  cta: "Join the movement",
  slides: [
    { kind: "testflow", caption: "TestFlow: CBT practice used by 6,000+ students" },
    { kind: "media", caption: "Eddyrus Media: campus news for 21,700+ followers" },
  ] satisfies Slide[],
  build: {
    title: "Building for students, one platform at a time",
    left: "I started Eddyrus Media because important news kept missing the students who needed it. In less than a year the channel passed 21,700 followers. When it had to start over, I rebuilt it to 6,200+. Every day it carries academic updates, university announcements, events and opportunities to thousands of OAU students.",
    right:
      "TestFlow came from the same place. Students needed a simple way to practise before exams, so I built a CBT platform for it. More than 6,000 students now use it to test what they know, find their gaps and walk into exams prepared.",
  },
  serve: {
    title: "Leadership is making sure everyone has a voice",
    body: "Leadership goes beyond holding a position. It means listening, getting information to the people who need it, and acting on what you hear. Here is where I do that today.",
    items: [
      { icon: "media", title: "Eddyrus Media", note: "Founder. Campus news for OAU students." },
      { icon: "testflow", title: "TestFlow", note: "CEO and Founder. CBT practice for 6,000+ students." },
      { icon: "nacos", title: "Running for NACOS PRO", note: "Public Relations Officer, NACOS OAU." },
      { icon: "rep", title: "Class Representative", note: "Department of Software Engineering, OAU." },
    ] satisfies Service[],
    button: "Message me on WhatsApp",
  },
  story: {
    title: "Not just a promise. Experience.",
    left: "I'm a Part 2 Software Engineering student at Obafemi Awolowo University. As class rep I've learned what it takes to listen to classmates, carry their concerns to the right people and come back with answers. On campus publicity teams I've helped get news and student activities out to everyone. Now I'm running for NACOS PRO to do the same for every computing student.",
    right:
      "I believe good representation needs to be accessible, accountable, open and consistent, and willing to act. I understand communication because I practise it every day. I understand the weight of leadership because I've carried it. That is what I bring.",
  },
  connect: {
    title: "Let's connect",
    body: "Want to get involved, share an idea or ask a question? Join the community and be part of what we're building.",
  },
  location: "I'm at OAU, Ile-Ife. I'll get back to you as soon as I can.",
  signoff: ["Cheers,", "Eddyrus"],
} as const;
