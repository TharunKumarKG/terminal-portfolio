import { ME } from "./data";
import { startMatrix } from "./matrix";

const H = ({ children }) => <span className="font-bold text-hi">{children}</span>;
const Link = ({ url }) => <a href={url} target="_blank" rel="noreferrer">{url.replace("mailto:", "")}</a>;
const Table = ({ rows }) => rows.map(([k, v]) => (
  <div key={k} className="flex gap-3"><span className="w-28 shrink-0"><H>{k}</H></span><span>{v}</span></div>
));
const Timeline = ({ items }) => items.map((x) => (
  <div key={x.title + x.place} className="mb-2">
    <H>{x.title}</H>, {x.place} <span className="text-dim">({x.when})</span>
    {x.detail && <div>{x.detail}</div>}
  </div>
));

export const THEMES = [
  "blue", "green", "amber", "neon", "ruby", "violet",
  "blood", "cobalt", "corporate", "cosmic", "dark", "dracula", "forest",
  "gruvbox", "hacker", "iceberg", "light", "matrix", "monokai", "nord",
  "pirate", "pride", "retro", "solarized", "sunset", "tokyo", "ubuntu",
];
export const COMMANDS = {
  help: { info: "list commands", run: () => <Table rows={Object.entries(COMMANDS).map(([k, c]) => [k, c.info])} /> },
  portfolio: {
  info: "open my portfolio website",
  run: () => {
    const url = "https://portfolio-ashy-eight-98.vercel.app/"; // paste your live address
    window.open(url, "_blank", "noopener");
    return (
      <div>
        Opening portfolio... If nothing opens,{" "}
        <a href={url} target="_blank" rel="noreferrer">click here</a>.
      </div>
    );
  },
  },
  about: { info: "who I am", run: () => <><H>Hi! I'm {ME.name}</H>, {ME.role} from {ME.city}<div>{ME.about}</div></> },
  education: { info: "what I studied", run: () => <Timeline items={ME.education} /> },
  skills: { info: "tools I use", run: () => <Table rows={Object.entries(ME.skills)} /> },
  projects: {
    info: "things I've built",
    run: () => ME.projects.map((p) => <div key={p.name} className="mb-2"><H>{p.name}</H><div>{p.tech}</div><div className="text-dim">{p.detail}</div></div>),
  },
  activities: { info: "events and activities", run: () => ME.activities.map((a) => <div key={a}>- {a}</div>) },
  contact: { info: "reach me", run: () => <Table rows={Object.entries(ME.links).map(([k, u]) => [k, <Link url={u} />])} /> },
  theme: {
  info: "change theme",
run: (arg) => {
  if (!THEMES.includes(arg))
    return <div className="whitespace-pre-line">{`Usage: theme <name>\n${THEMES.join("\n")}`}</div>;
  document.documentElement.dataset.theme = arg;
  return `Theme set to ${arg}.`;
},
},
  clear: { info: "clear the screen", run: () => null },
  hobbies: {info: "what I enjoy",run: () => "Reading, chess , coding challenges and Badminton"},
  certificates: {info: "my certificates", run: () => ME.certificates.map((c) => <div key={c}>- {c}</div>),},
  greet: { info: "greet <name>", run: (arg) => `Hello, ${arg || "visitor"}!`,},
  matrix: {
    info: "matrix [theme] - digital rain",
    run: (arg) => {
      if (arg && !THEMES.includes(arg)) return `Usage: matrix ${THEMES.join(" | ")}`;
      setTimeout(() => startMatrix(arg), 1000);
      return `🌌 Starting Matrix in ${arg || "current"} theme... Press Esc or click to stop.`;
    },
  },
  services: {
  info: "what I offer",
  run: () => ME.services.map((s) => (
    <div key={s.name} className="mb-2">
      <H>{s.name}</H>
      <div>{s.detail}</div>
    </div>
  )),
  },
  cv: {
  info: "view or download my resume",
  run: () => (
    <>
      <div>📄 <a href="./resume.pdf" target="_blank" rel="noreferrer">View CV</a></div>
      <div>⬇️ <a href="./resume.pdf" download="Tharun_Kumar_Resume.pdf">Download CV</a></div>
    </>
  ),
  },

};
