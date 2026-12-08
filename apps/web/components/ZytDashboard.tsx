"use client";

import { useState } from "react";
import {
  Archive, Bell, CalendarDays, ChevronDown, ChevronLeft, ChevronRight,
  Clock3, FolderKanban, Grid2X2, HelpCircle, Layers3,
  MessageSquareText, MoreHorizontal, Plus, Search, Settings, Users,
} from "lucide-react";

const projects = [
  { title: "Nike Brand Campaign", type: "Commercial", progress: 72, due: "Dec 18", image: "bg-[linear-gradient(145deg,#d7d0c8_0%,#a9a19a_48%,#62615e_100%)]" },
  { title: "Faye Spring Editorial", type: "Photography", progress: 48, due: "Dec 22", image: "bg-[linear-gradient(145deg,#ead7c9_0%,#b68a76_48%,#724b3d_100%)]" },
  { title: "Morrow Launch Film", type: "Video", progress: 86, due: "Dec 14", image: "bg-[linear-gradient(145deg,#cbd0d5_0%,#8a969f_48%,#46525b_100%)]" },
];

const activities = [
  { initials: "KA", name: "Kara Adams", action: "uploaded 6 selects", project: "Nike Brand Campaign", time: "12 min ago", tone: "bg-[#fee2e2]" },
  { initials: "JM", name: "Jules Morgan", action: "left a review on", project: "Morrow Launch Film", time: "38 min ago", tone: "bg-[#f8f8f8]" },
  { initials: "NO", name: "Nia Okafor", action: "completed a task in", project: "Faye Spring Editorial", time: "1 hr ago", tone: "bg-[#f0f0f0]" },
];

const timelineProjects = [
  { name: "Nike Brand Campaign", owner: "KA", start: "8%", width: "42%", tone: "bg-[#dc2626]", phase: "Production" },
  { name: "Faye Spring Editorial", owner: "NO", start: "24%", width: "34%", tone: "bg-[#ef6a68]", phase: "Review" },
  { name: "Morrow Launch Film", owner: "JM", start: "48%", width: "38%", tone: "bg-[#1f1f21]", phase: "Final edit" },
];

export default function ZytDashboard() {
  const [activeNav, setActiveNav] = useState("Overview");

  return (
    <main className="min-h-screen bg-[#fafafa] text-[#1d1d1f]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[232px] flex-col border-r border-[#ececec] bg-white px-4 py-5 lg:flex">
        <div className="flex items-center gap-3 px-2">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#dc2626] text-lg font-black text-white">Z</div>
          <div><p className="font-black tracking-[-0.03em]">Zyt Studio</p><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#a1a1a1]">Workspace</p></div>
        </div>

        <nav className="mt-9 space-y-1">
          {[
            [Grid2X2, "Overview"], [FolderKanban, "Projects"],
            [Layers3, "Assets"], [CalendarDays, "Timeline"], [Users, "Clients"],
          ].map(([Icon, label]) => {
            const NavIcon = Icon as typeof Grid2X2;
            const isActive = activeNav === label;
            return <button key={label as string} onClick={() => setActiveNav(label as string)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold ${isActive ? "bg-[#fee2e2] text-[#dc2626]" : "text-[#77777a] hover:bg-[#f7f7f7]"}`}><NavIcon size={18} /> {label as string}</button>;
          })}
        </nav>

        <div className="mt-auto space-y-1">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-[#77777a]"><MessageSquareText size={18}/> Messages <span className="ml-auto grid h-5 w-5 place-items-center rounded-full bg-[#dc2626] text-[10px] text-white">4</span></button>
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-[#77777a]"><Archive size={18}/> Archive</button>
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-[#77777a]"><Settings size={18}/> Settings</button>
          <div className="mt-4 flex items-center gap-3 border-t border-[#ededed] px-2 pt-4">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#fee2e2] text-xs font-black text-[#dc2626]">AM</div>
            <div><p className="text-sm font-bold">Alex Morgan</p><p className="text-xs text-[#a1a1a1]">Studio lead</p></div>
            <ChevronDown size={15} className="ml-auto text-[#a1a1a1]" />
          </div>
        </div>
      </aside>

      <section className="min-h-screen lg:ml-[232px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center border-b border-[#ececec] bg-white/95 px-5 backdrop-blur lg:px-8">
          <div className="flex items-center gap-3 lg:hidden"><div className="grid h-9 w-9 place-items-center rounded-xl bg-[#dc2626] text-sm font-black text-white">Z</div><span className="font-black">Zyt Studio</span></div>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden h-10 items-center gap-2 rounded-xl border border-[#e7e7e7] bg-[#fafafa] px-3 sm:flex"><Search size={16} className="text-[#aaa]"/><input aria-label="Search" placeholder="Search workspace" className="w-44 bg-transparent text-sm outline-none placeholder:text-[#aaa]" /></div>
            <button aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-xl border border-[#e7e7e7] bg-white"><Bell size={17}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full border border-white bg-[#dc2626]" /></button>
            <button className="flex h-10 items-center gap-2 rounded-xl bg-[#dc2626] px-4 text-sm font-bold text-white shadow-[0_6px_16px_rgba(220,38,38,.16)]"><Plus size={16}/> <span className="hidden sm:inline">New project</span></button>
          </div>
        </header>

        <div className="mx-auto max-w-[1240px] px-5 py-7 lg:px-8 lg:py-9">
          <div className="flex items-end justify-between">
            <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#aaa]">Monday, December 8</p><h1 className="mt-2 text-[34px] font-black tracking-[-0.045em] sm:text-[42px]">Good morning, Alex</h1></div>
            <button className="hidden h-10 items-center gap-2 rounded-xl border border-[#e7e7e7] bg-white px-3 text-sm font-bold text-[#77777a] sm:flex"><CalendarDays size={16}/> This week <ChevronDown size={14}/></button>
          </div>

          {activeNav === "Overview" && (
            <>
          <section className="mt-7 grid gap-4 md:grid-cols-3">
            {[
              ["Active projects", "12", "+3 this month", "bg-[#dc2626] text-white"],
              ["Tasks due", "28", "6 need attention", "bg-white border border-[#ececec]"],
              ["Team capacity", "76%", "4 people online", "bg-white border border-[#ececec]"],
            ].map(([label, value, detail, tone]) => (
              <div key={label} className={`${tone} rounded-2xl p-5`}><p className={`text-xs font-bold ${label === "Active projects" ? "text-white/75" : "text-[#999]"}`}><span>{label}</span></p><div className="mt-5 flex items-end justify-between"><p className="text-[34px] font-black tracking-[-0.04em]">{value}</p><p className={`mb-1 text-xs font-bold ${label === "Active projects" ? "text-white/75" : "text-[#999]"}`}>{detail}</p></div></div>
            ))}
          </section>

          <section className="mt-5 grid gap-5 xl:grid-cols-[1.5fr_.75fr]">
            <div>
              <div className="mb-4 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#aaa]">In production</p><h2 className="mt-1 text-xl font-black">Active projects</h2></div><button className="text-sm font-bold text-[#dc2626]">View all</button></div>
              <div className="grid gap-4 md:grid-cols-3">
                {projects.map((project) => (
                  <article key={project.title} className="overflow-hidden rounded-2xl border border-[#e7e7e7] bg-white">
                    <div className={`relative h-36 ${project.image}`}><div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.12)_25%,transparent_25%)] bg-[size:18px_18px]"/><button aria-label="Project menu" className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90"><MoreHorizontal size={16}/></button><span className="absolute bottom-3 left-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.08em] text-[#dc2626]">{project.type}</span></div>
                    <div className="p-4"><div className="flex items-start justify-between gap-3"><h3 className="font-black">{project.title}</h3><div className="flex -space-x-2"><span className="grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-[#fee2e2] text-[9px] font-black">KA</span><span className="grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-[#efefef] text-[9px] font-black">JM</span></div></div><div className="mt-5"><div className="mb-2 flex justify-between text-xs"><span className="font-bold text-[#aaa]">Progress</span><span className="font-black">{project.progress}%</span></div><div className="h-1.5 overflow-hidden rounded-full bg-[#f0f0f0]"><div className="h-full rounded-full bg-[#dc2626]" style={{width:`${project.progress}%`}} /></div></div><div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#aaa]"><Clock3 size={14}/> Due {project.due}</div></div>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#aaa]">Live feed</p><h2 className="mt-1 text-xl font-black">Recent activity</h2></div><button aria-label="Activity help"><HelpCircle size={18} className="text-[#aaa]"/></button></div>
              <div className="rounded-2xl border border-[#e7e7e7] bg-white p-2">
                {activities.map((activity) => <div key={activity.name} className="flex gap-3 rounded-xl px-2 py-3 hover:bg-[#fafafa]"><div className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[10px] font-black ${activity.tone}`}>{activity.initials}</div><div className="min-w-0"><p className="text-sm leading-5"><span className="font-black">{activity.name}</span> <span className="text-[#77777a]">{activity.action}</span></p><p className="truncate text-xs font-bold text-[#dc2626]">{activity.project}</p><p className="mt-1 text-[10px] font-bold text-[#aaa]">{activity.time}</p></div></div>)}
              </div>

              <div className="mt-4 rounded-2xl bg-[#1f1f21] p-5 text-white"><div className="flex items-start justify-between"><div><p className="text-xs font-bold text-[#bcbcbc]">Next deadline</p><p className="mt-2 text-lg font-black">Morrow Launch Film</p></div><div className="grid h-10 w-10 place-items-center rounded-xl bg-[#dc2626]"><CalendarDays size={18}/></div></div><div className="mt-5 flex items-end justify-between"><div><p className="text-[30px] font-black">Dec 14</p><p className="text-xs text-[#bcbcbc]">6 days remaining</p></div><button className="rounded-xl bg-white px-3 py-2 text-xs font-black text-[#1f1f21]">Open brief</button></div></div>
            </div>
          </section>
          </>
          )}

          {activeNav === "Timeline" && (
          <section className="mt-2 grid gap-5">
            <div className="rounded-2xl border border-[#e7e7e7] bg-white p-5">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#aaa]">Production schedule</p><h2 className="mt-1 text-2xl font-black">December 8–14</h2></div>
                <div className="flex items-center gap-2"><button aria-label="Previous week" className="grid h-9 w-9 place-items-center rounded-xl border border-[#e7e7e7]"><ChevronLeft size={16}/></button><button className="h-9 rounded-xl border border-[#e7e7e7] px-3 text-xs font-bold">Today</button><button aria-label="Next week" className="grid h-9 w-9 place-items-center rounded-xl border border-[#e7e7e7]"><ChevronRight size={16}/></button></div>
              </div>

              <div className="overflow-x-auto">
                <div className="min-w-[760px]">
                  <div className="grid grid-cols-[180px_repeat(7,minmax(82px,1fr))] border-b border-[#ececec] pb-3">
                    <p className="text-xs font-bold text-[#aaa]">Project</p>
                    {["Mon 8","Tue 9","Wed 10","Thu 11","Fri 12","Sat 13","Sun 14"].map((day, index) => <div key={day} className={`text-center text-xs font-bold ${index === 3 ? "text-[#dc2626]" : "text-[#77777a]"}`}><span className="block">{day.split(" ")[0]}</span><span className="mt-1 block text-sm text-[#1d1d1f]">{day.split(" ")[1]}</span></div>)}
                  </div>

                  {timelineProjects.map((project, projectIndex) => (
                    <div key={project.name} className="grid grid-cols-[180px_repeat(7,minmax(82px,1fr))] items-center border-b border-[#f0f0f0] py-4 last:border-0">
                      <div className="flex items-center gap-3 pr-3"><div className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-[#fee2e2] text-[10px] font-black">{project.owner}</div><div><p className="truncate text-xs font-black">{project.name}</p><p className="mt-1 text-[10px] font-bold text-[#aaa]">{project.phase}</p></div></div>
                      <div className="relative col-span-7 h-11">
                        <div className="absolute inset-y-0 left-0 right-0 grid grid-cols-7"><div /><div /><div /><div /><div /><div /><div /></div>
                        <div className={`absolute top-1 h-9 rounded-xl ${project.tone} px-3 text-xs font-black text-white shadow-sm`} style={{ left: projectIndex === 0 ? "4%" : projectIndex === 1 ? "20%" : "44%", width: projectIndex === 2 ? "44%" : "54%" }}><span className="flex h-full items-center truncate">{project.phase}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
          )}
        </div>
      </section>
    </main>
  );
}
