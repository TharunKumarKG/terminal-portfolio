import { useEffect, useRef, useState } from "react";
import figlet from "figlet";
import nameFont from "figlet/importable-fonts/3D Diagonal.js";
import { ME } from "./data";
import { COMMANDS } from "./commands";

figlet.parseFont("shadow", nameFont);
// One word per line so long names fit on small screens
const BANNER = figlet.textSync(ME.name, { font: "shadow" });
const Prompt = () => <span className="shrink-0 text-accent">visitor@portfolio:~$</span>;

export default function App() {
  const [log, setLog] = useState([]);
  const [value, setValue] = useState("");
  const [past, setPast] = useState([]);
  const [pos, setPos] = useState(0);
  const input = useRef(null);

useEffect(() => {
  input.current.scrollIntoView({ block: "nearest" });
}, [log]);

  function run() {
    const line = value.trim();
    const [name, ...args] = line.split(/\s+/);
    const key = name.toLowerCase();
    const next = line ? [...past, line] : past;
    setPast(next);
    setPos(next.length);
    setValue("");
    if (key === "clear") return setLog([]);
    let output = null;
    if (line) {
      output = Object.hasOwn(COMMANDS, key)
        ? COMMANDS[key].run(args.join(" ").toLowerCase())
        : `${name}: command not found. Type help.`;
    }
    setLog((l) => [...l, { line, output }]);
  }

  function onKeyDown(e) {
    if (e.key === "Enter") run();
    else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const i = Math.max(0, Math.min(past.length, pos + (e.key === "ArrowUp" ? -1 : 1)));
      setPos(i);
      setValue(past[i] ?? "");
    } else if (e.key === "Tab" && value) {
      const match = Object.keys(COMMANDS).find((c) => c.startsWith(value.toLowerCase()));
      if (match) { e.preventDefault(); setValue(match); }
    } else if (e.ctrlKey && e.key === "l") {
      e.preventDefault();
      setLog([]);
    }
  }

  return (
    <main className="min-h-screen p-4 text-sm sm:text-base" onClick={() => !String(window.getSelection()) && input.current.focus()}>
      <h1 aria-label={ME.name} className="overflow-x-auto">
      <pre aria-hidden="true" className="text-[length:min(1.4vw,14px)] leading-tight text-accent">{BANNER}</pre>
      </h1>
      <p className="my-4">Welcome to my terminal portfolio. Type <span className="text-hi">help</span> to see the commands.</p>
      <div aria-live="polite">
        {log.map((entry, i) => (
          <div key={i} className="mb-3">
            <div className="flex gap-2"><Prompt /><span className="break-all">{entry.line}</span></div>
            <div className="break-words">{entry.output}</div>
          </div>
        ))}
      </div>
      <label className="flex gap-2">
        <Prompt />
        <input ref={input} autoFocus autoCapitalize="off" autoComplete="off" spellCheck="false" aria-label="Command"
          className="min-w-0 flex-1 bg-transparent text-base caret-accent outline-none"
          value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={onKeyDown} />
      </label>
    </main>
  );
}
