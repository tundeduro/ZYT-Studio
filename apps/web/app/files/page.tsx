"use client";

import { useState } from "react";
import { Download, FileText, Folder, Image, Link2, MoreHorizontal, Pause, Upload, Video } from "lucide-react";

const folders = ["Briefs", "References", "Raw", "Works in Progress", "Finals", "Contracts"];

const files = [
	{ name: "Campaign master selects", type: "Archive", size: "184 MB", version: "v3", scan: "Clean", icon: Folder },
	{ name: "Editorial proof v1", type: "PDF", size: "12 MB", version: "v1", scan: "Clean", icon: FileText },
	{ name: "Demo master", type: "WAV", size: "720 MB", version: "v1", scan: "Scanning", icon: Video },
	{ name: "Reference frames", type: "PNG", size: "48 MB", version: "v2", scan: "Clean", icon: Image },
];

export default function FilesPage() {
	const [uploading, setUploading] = useState(false);
	const [paused, setPaused] = useState(false);

	return (
		<main className="min-h-screen bg-[#fafafa] px-5 py-9 text-[#1d1d1f] lg:px-8">
			<div className="mx-auto max-w-[1180px]">
				<div className="flex items-end justify-between">
					<div>
						<p className="text-xs font-bold uppercase tracking-[0.14em] text-[#dc2626]">Nike Brand Campaign</p>
						<h1 className="mt-2 text-4xl font-black tracking-[-0.04em]">Files</h1>
					</div>
					<button
						onClick={() => setUploading(true)}
						className="flex h-11 items-center gap-2 rounded-xl bg-[#dc2626] px-4 text-sm font-black text-white"
					>
						<Upload size={16} /> Upload file
					</button>
				</div>

				{uploading && (
					<div className="mt-6 rounded-2xl border border-[#e7e7e7] bg-white p-5">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm font-black">campaign-master.mp4</p>
								<p className="mt-1 text-xs text-[#999]">1.8 GB · Resumable upload</p>
							</div>
							<button
								onClick={() => setPaused((value) => !value)}
								className="grid h-9 w-9 place-items-center rounded-xl border border-[#e7e7e7]"
							>
								<Pause size={16} />
							</button>
						</div>
						<div className="mt-4 h-2 overflow-hidden rounded-full bg-[#f0f0f0]">
							<div
								className={`h-full rounded-full bg-[#dc2626] transition-all ${paused ? "w-[38%]" : "w-[68%]"}`}
							/>
						</div>
						<div className="mt-2 flex justify-between text-xs font-bold text-[#999]">
							<span>{paused ? "Paused at 38%" : "Uploading at 68%"}</span>
							<button onClick={() => setUploading(false)} className="text-[#dc2626]">
								Cancel
							</button>
						</div>
					</div>
				)}

				<section className="mt-7 grid gap-5 lg:grid-cols-[220px_1fr]">
					<aside className="rounded-2xl border border-[#e7e7e7] bg-white p-3">
						<p className="px-2 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#999]">Folders</p>
						{folders.map((folder, index) => (
							<button
								key={folder}
								className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold ${
									index === 3 ? "bg-[#fff1f1] text-[#dc2626]" : "text-[#77777a] hover:bg-[#fafafa]"
								}`}
							>
								<Folder size={17} />
								{folder}
							</button>
						))}
					</aside>
					<div className="overflow-hidden rounded-2xl border border-[#e7e7e7] bg-white">
						<div className="grid grid-cols-[1.5fr_.5fr_.5fr_.5fr_80px] border-b border-[#ececec] px-5 py-3 text-xs font-bold text-[#999]">
							<span>Name</span>
							<span>Size</span>
							<span>Version</span>
							<span>Scan</span>
							<span />
						</div>
						{files.map((file) => {
							const Icon = file.icon;
							return (
								<div
									key={file.name}
									className="grid grid-cols-[1.5fr_.5fr_.5fr_.5fr_80px] items-center border-b border-[#ececec] px-5 py-4 last:border-0"
								>
									<div className="flex items-center gap-3">
										<div className="grid h-10 w-10 place-items-center rounded-xl bg-[#f6f6f6] text-[#77777a]">
											<Icon size={18} />
										</div>
										<div>
											<p className="text-sm font-black">{file.name}</p>
											<p className="mt-1 text-xs text-[#999]">{file.type}</p>
										</div>
									</div>
									<p className="text-xs font-bold text-[#77777a]">{file.size}</p>
									<span className="w-fit rounded-full bg-[#f2f2f2] px-2 py-1 text-xs font-bold">
										{file.version}
									</span>
									<span
										className={`w-fit rounded-full px-2 py-1 text-xs font-bold ${
											file.scan === "Clean" ? "bg-[#edf7ef] text-[#397a4a]" : "bg-[#fff1f1] text-[#dc2626]"
										}`}
									>
										{file.scan}
									</span>
									<div className="flex justify-end gap-1">
										<button
											aria-label={`Download ${file.name}`}
											className="grid h-8 w-8 place-items-center rounded-lg border border-[#e7e7e7]"
										>
											<Download size={14} />
										</button>
										<button
											aria-label={`Share ${file.name}`}
											className="grid h-8 w-8 place-items-center rounded-lg border border-[#e7e7e7]"
										>
											<Link2 size={14} />
										</button>
										<button
											aria-label={`More options for ${file.name}`}
											className="grid h-8 w-8 place-items-center rounded-lg"
										>
											<MoreHorizontal size={15} />
										</button>
									</div>
								</div>
							);
						})}
					</div>
				</section>
			</div>
		</main>
	);
}
