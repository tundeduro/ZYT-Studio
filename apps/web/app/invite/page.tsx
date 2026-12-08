export default function InvitePage() {
  return (
    <main className="min-h-screen bg-[#fafafa] px-5 py-10 text-[#1d1d1f]">
      <div className="mx-auto max-w-[760px]">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#dc2626]">Workspace</p>
        <h1 className="mt-2 text-4xl font-black tracking-[-0.04em]">Invite your team</h1>
        <section className="mt-8 rounded-2xl border border-[#e7e7e7] bg-white p-6">
          <form className="grid gap-4 sm:grid-cols-[1fr_180px_auto]"><div><label htmlFor="email" className="mb-2 block text-sm font-bold">Email address</label><input id="email" name="email" type="email" placeholder="person@studio.com" className="h-12 w-full rounded-xl border border-[#e7e7e7] px-4 text-sm outline-none focus:border-[#dc2626]" /></div><div><label htmlFor="role" className="mb-2 block text-sm font-bold">Role</label><select id="role" name="role" className="h-12 w-full rounded-xl border border-[#e7e7e7] bg-white px-3 text-sm"><option>Manager</option><option>Talent</option><option>Client</option><option>Guest</option></select></div><button type="button" className="h-12 self-end rounded-xl bg-[#dc2626] px-5 text-sm font-black text-white">Send invite</button></form>
          <div className="mt-8 border-t border-[#ececec] pt-5"><div className="flex items-center justify-between rounded-xl bg-[#fafafa] px-4 py-3"><div><p className="text-sm font-bold">maya@zyt.studio</p><p className="mt-1 text-xs text-[#77777a]">Manager · invited 2 hours ago</p></div><span className="rounded-full bg-[#fff1f1] px-3 py-1 text-xs font-bold text-[#dc2626]">Pending</span></div></div>
        </section>
      </div>
    </main>
  );
}
