const clients = [
  { name: "Nike Creative", type: "Brand", status: "Active", projects: 3, owner: "Alex Morgan", tone: "bg-[#dc2626] text-white" },
  { name: "Faye Adu", type: "Artist", status: "Active", projects: 2, owner: "Maya Chen", tone: "bg-[#fee2e2] text-[#dc2626]" },
  { name: "Nova Records", type: "Label", status: "Lead", projects: 1, owner: "Alex Morgan", tone: "bg-[#1f1f21] text-white" },
];

export default function ClientsPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] px-5 py-9 text-[#1d1d1f] lg:px-8">
      <div className="mx-auto max-w-[1180px]"><div className="flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#dc2626]">CRM</p><h1 className="mt-2 text-4xl font-black tracking-[-0.04em]">Clients</h1></div><button className="h-11 rounded-xl bg-[#dc2626] px-4 text-sm font-black text-white">Add client</button></div>
        <section className="mt-7 overflow-hidden rounded-2xl border border-[#e7e7e7] bg-white"><div className="grid grid-cols-[1.4fr_.7fr_.5fr_.8fr_60px] border-b border-[#ececec] px-5 py-3 text-xs font-bold text-[#999]"><span>Client</span><span>Type</span><span>Status</span><span>Owner</span><span /></div>{clients.map((client) => <div key={client.name} className="grid grid-cols-[1.4fr_.7fr_.5fr_.8fr_60px] items-center border-b border-[#ececec] px-5 py-4 last:border-0"><div className="flex items-center gap-3"><div className={`grid h-10 w-10 place-items-center rounded-xl text-xs font-black ${client.tone}`}>{client.name.slice(0, 2).toUpperCase()}</div><div><p className="font-black">{client.name}</p><p className="mt-1 text-xs text-[#999]">{client.projects} active project{client.projects === 1 ? "" : "s"}</p></div></div><p className="text-sm font-bold text-[#77777a]">{client.type}</p><span className={`w-fit rounded-full px-2.5 py-1 text-xs font-bold ${client.status === "Active" ? "bg-[#edf7ef] text-[#397a4a]" : "bg-[#fff1f1] text-[#dc2626]"}`}>{client.status}</span><p className="text-sm font-bold">{client.owner}</p><button className="ml-auto text-sm font-bold text-[#aaa]">•••</button></div>)}</section>
      </div>
    </main>
  );
}
