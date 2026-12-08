import Link from "next/link";

export default function SignupPage() {
  return (
    <main className="grid min-h-screen bg-[#fafafa] text-[#1d1d1f] lg:grid-cols-[1fr_460px]">
      <section className="hidden flex-col justify-between bg-[#dc2626] p-12 text-white lg:flex">
        <Link href="/" className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-white font-black text-[#dc2626]">Z</div><span className="font-black">ZYT Studio</span></Link>
        <div className="max-w-lg"><h1 className="text-5xl font-black leading-tight tracking-[-0.05em]">Build your studio workspace.</h1><p className="mt-5 text-lg leading-8 text-white/80">Bring clients, projects, talent and delivery into one clear system.</p></div>
        <p className="text-xs text-white/70">Workspace setup takes less than a minute</p>
      </section>
      <section className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-[380px]"><h1 className="text-3xl font-black tracking-[-0.04em]">Create a workspace</h1><p className="mt-2 text-sm text-[#77777a]">Start managing the work under one account.</p>
          <form action="/" className="mt-8 space-y-4"><div className="grid grid-cols-2 gap-3"><div><label htmlFor="firstName" className="mb-2 block text-sm font-bold">First name</label><input id="firstName" name="firstName" required className="h-12 w-full rounded-xl border border-[#e7e7e7] px-4 text-sm outline-none focus:border-[#dc2626]" /></div><div><label htmlFor="lastName" className="mb-2 block text-sm font-bold">Last name</label><input id="lastName" name="lastName" required className="h-12 w-full rounded-xl border border-[#e7e7e7] px-4 text-sm outline-none focus:border-[#dc2626]" /></div></div><div><label htmlFor="workspace" className="mb-2 block text-sm font-bold">Workspace name</label><input id="workspace" name="workspace" required className="h-12 w-full rounded-xl border border-[#e7e7e7] px-4 text-sm outline-none focus:border-[#dc2626]" placeholder="ZYT Studio" /></div><div><label htmlFor="email" className="mb-2 block text-sm font-bold">Work email</label><input id="email" name="email" type="email" required className="h-12 w-full rounded-xl border border-[#e7e7e7] px-4 text-sm outline-none focus:border-[#dc2626]" /></div><button type="submit" className="h-12 w-full rounded-xl bg-[#dc2626] text-sm font-black text-white">Create workspace</button></form>
          <p className="mt-6 text-center text-sm text-[#77777a]">Already registered? <Link href="/login" className="font-bold text-[#dc2626]">Sign in</Link></p>
        </div>
      </section>
    </main>
  );
}
