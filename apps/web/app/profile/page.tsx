export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-[#fafafa] px-5 py-10 text-[#1d1d1f]">
      <div className="mx-auto max-w-[760px]">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#dc2626]">Account</p>
        <h1 className="mt-2 text-4xl font-black tracking-[-0.04em]">Profile & preferences</h1>
        <section className="mt-8 rounded-2xl border border-[#e7e7e7] bg-white p-6">
          <div className="flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-full bg-[#fee2e2] text-lg font-black text-[#dc2626]">AM</div><div><h2 className="text-lg font-black">Alex Morgan</h2><p className="text-sm text-[#77777a]">alex@zyt.studio · Owner</p></div></div>
          <form className="mt-8 grid gap-5 sm:grid-cols-2"><div><label htmlFor="timezone" className="mb-2 block text-sm font-bold">Timezone</label><select id="timezone" name="timezone" className="h-12 w-full rounded-xl border border-[#e7e7e7] bg-white px-3 text-sm"><option>America/Toronto</option><option>America/Vancouver</option><option>Africa/Lagos</option></select></div><div><label htmlFor="currency" className="mb-2 block text-sm font-bold">Display currency</label><select id="currency" name="currency" className="h-12 w-full rounded-xl border border-[#e7e7e7] bg-white px-3 text-sm"><option>CAD</option><option>NGN</option></select></div><div className="sm:col-span-2"><label htmlFor="notifications" className="mb-2 block text-sm font-bold">Email notifications</label><select id="notifications" name="notifications" className="h-12 w-full rounded-xl border border-[#e7e7e7] bg-white px-3 text-sm"><option>All project updates</option><option>Mentions and assignments</option><option>Important alerts only</option></select></div><button type="button" className="h-12 rounded-xl bg-[#dc2626] px-5 text-sm font-black text-white sm:w-fit">Save preferences</button></form>
        </section>
      </div>
    </main>
  );
}
