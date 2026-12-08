const stages = [
  { name: "Brief", projects: ["Nova Album Rollout"], tone: "bg-[#f7f7f7]" },
  { name: "Discovery", projects: [], tone: "bg-[#f7f7f7]" },
  { name: "Concept", projects: [], tone: "bg-[#f7f7f7]" },
  { name: "Production", projects: ["Nike Brand Campaign"], tone: "bg-[#fee2e2]" },
  { name: "Review", projects: ["Faye Spring Editorial"], tone: "bg-[#fff1f1]" },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] px-5 py-9 text-[#1d1d1f] lg:px-8">
      <div className="mx-auto max-w-[1180px]"><div className="flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#dc2626]">Creative pipeline</p><h1 className="mt-2 text-4xl font-black tracking-[-0.04em]">Projects</h1></div><button className="h-11 rounded-xl bg-[#dc2626] px-4 text-sm font-black text-white">New project</button></div>
        <section className="mt-7 overflow-x-auto"><div className="flex min-w-[900px] gap-4">{stages.map((stage) => <div key={stage.name} className="w-[210px] shrink-0 rounded-2xl border border-[#e7e7e7] bg-white p-3"><div className="flex items-center justify-between px-1 pb-3"><h2 className="text-sm font-black">{stage.name}</h2><span className="grid h-6 w-6 place-items-center rounded-full bg-[#f2f2f2] text-xs font-bold">{stage.projects.length}</span></div>{stage.projects.length ? stage.projects.map((project) => <article key={project} className="rounded-xl border border-[#ececec] p-4"><p className="text-sm font-black">{project}</p><p className="mt-3 text-xs font-bold text-[#999]">Dec 18 · Maya Chen</p><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#f0f0f0]"><div className={`h-full rounded-full ${stage.name === "Production" ? "bg-[#dc2626] w-[72%]" : "bg-[#ef6a68] w-[48%]"}`} /></div></article>) : <div className="rounded-xl border border-dashed border-[#e7e7e7] px-3 py-8 text-center text-xs font-bold text-[#aaa]">Drop a project</div>}</div>)}</div></section>
      </div>
    </main>
  );
}
