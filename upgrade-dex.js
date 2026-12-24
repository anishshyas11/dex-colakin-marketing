const fs = require("fs");
if (!fs.existsSync("app/page.js")) {
  console.error("Run this inside the dex-site folder that contains the app folder.");
  process.exit(1);
}
fs.writeFileSync("app/components/Why.jsx", `const tools = ["Design tool", "Ticketing tool", "CI/CD pipeline", "Test suite", "Monitoring dashboard"];
const points = [
  { title: "Less tool juggling", text: "Instead of stitching separate tools together, your team runs the whole cycle inside DeX." },
  { title: "Start in plain English", text: "Describe the business problem clearly. DeX works from a spec built on that description." },
  { title: "Direct more agents", text: "AI agents absorb much of the repetitive delivery work, reducing dependence on a large internal team." },
];

export default function Why() {
  return (
    <section id="why" className="px-6 py-24">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Why teams choose one platform</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {tools.map((t) => (
            <span key={t} className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-400">{t}</span>
          ))}
          <span className="rounded-full bg-indigo-500 px-4 py-2 text-sm font-medium text-white">One DeX workspace</span>
        </div>
        <div className="mt-12 grid gap-6 text-left md:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} className="rounded-2xl border border-indigo-400/20 bg-indigo-500/5 p-6">
              <h3 className="text-lg font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{p.text}</p>
            </div>
          ))}
        </div>
        <a href="#contact" className="mt-10 inline-block rounded-full bg-indigo-500 px-6 py-3 font-medium text-white hover:bg-indigo-400">Start your project</a>
      </div>
    </section>
  );
}
`);
let page = fs.readFileSync("app/page.js", "utf8");
if (!page.includes("components/Why")) {
  page = 'import Why from "./components/Why";\n' + page.replace("<Features />", "<Why /><Features />");
  fs.writeFileSync("app/page.js", page);
}
let data = fs.readFileSync("app/data.js", "utf8");
if (!data.includes('"#why"')) {
  data = data.replace("export const nav = [", 'export const nav = [\n  { label: "Why DeX", href: "#why" },');
  fs.writeFileSync("app/data.js", data);
}
console.log("Upgrade added. Check the browser.");
