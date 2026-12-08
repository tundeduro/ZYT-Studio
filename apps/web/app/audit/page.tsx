const records = [
	{
		action: "Workspace created",
		actor: "Alex Morgan",
		time: "Dec 8, 12:00 PM",
		target: "ZYT Studio",
	},
	{
		action: "Invitation sent",
		actor: "Alex Morgan",
		time: "Dec 8, 10:34 AM",
		target: "maya@zyt.studio",
	},
	{
		action: "Role updated",
		actor: "Alex Morgan",
		time: "Dec 7, 4:18 PM",
		target: "Jordan Bell → Talent",
	},
];

export default function AuditPage() {
	return (
		<main className="min-h-screen bg-[#fafafa] px-5 py-10 text-[#1d1d1f]">
			<div className="mx-auto max-w-[920px]">
				<p className="text-xs font-bold uppercase tracking-[0.14em] text-[#dc2626]">
					Owner only
				</p>
				<h1 className="mt-2 text-4xl font-black tracking-[-0.04em]">
					Audit log
				</h1>
				<section className="mt-8 overflow-hidden rounded-2xl border border-[#e7e7e7] bg-white">
					{records.map((record) => (
						<div
							key={record.action + record.target}
							className="flex items-center border-b border-[#ececec] px-5 py-4 last:border-0"
						>
							<div className="grid h-10 w-10 place-items-center rounded-full bg-[#fee2e2] text-xs font-black text-[#dc2626]">
								AM
							</div>
							<div className="ml-3">
								<p className="text-sm font-black">{record.action}</p>
								<p className="mt-1 text-xs text-[#77777a]">
									{record.actor} · {record.target}
								</p>
							</div>
							<p className="ml-auto text-xs font-bold text-[#a1a1a1]">
								{record.time}
							</p>
						</div>
					))}
				</section>
			</div>
		</main>
	);
}
