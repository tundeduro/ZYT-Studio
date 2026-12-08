import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-[#fafafa] text-[#1d1d1f] lg:grid-cols-[1fr_460px]">
      <section className="hidden flex-col justify-between bg-[#111113] p-12 text-white lg:flex">
        <Link href="/" className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-[#dc2626] font-black">Z</div><span className="font-black">ZYT Studio</span></Link>
        <div className="max-w-lg"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ef6a68]">Studio workspace</p><h1 className="mt-4 text-5xl font-black leading-tight tracking-[-0.05em]">Every project. Every team. One workspace.</h1></div>
        <p className="text-xs text-[#aaa]">Secure workspace access</p>
      </section>
      <section className="flex items-center justify-center px-6">
        <div className="w-full max-w-[360px]">
          <div className="mb-8 lg:hidden"><Link href="/" className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-[#dc2626] font-black text-white">Z</div><span className="font-black">ZYT Studio</span></Link></div>
          <h1 className="text-3xl font-black tracking-[-0.04em]">Welcome back</h1><p className="mt-2 text-sm text-[#77777a]">Sign in to your studio workspace.</p>
          <form action="/" className="mt-8 space-y-4">
            <div><label htmlFor="email" className="mb-2 block text-sm font-bold">Email</label><input id="email" name="email" type="email" required className="h-12 w-full rounded-xl border border-[#e7e7e7] px-4 text-sm outline-none focus:border-[#dc2626]" placeholder="you@studio.com" /></div>
            <div><div className="mb-2 flex justify-between"><label htmlFor="password" className="text-sm font-bold">Password</label><button type="button" className="text-xs font-bold text-[#dc2626]">Forgot password?</button></div><input id="password" name="password" type="password" required className="h-12 w-full rounded-xl border border-[#e7e7e7] px-4 text-sm outline-none focus:border-[#dc2626]" /></div>
            <button type="submit" className="h-12 w-full rounded-xl bg-[#dc2626] text-sm font-black text-white">Sign in</button>
          </form>
          <p className="mt-6 text-center text-sm text-[#77777a]">New to ZYT? <Link href="/signup" className="font-bold text-[#dc2626]">Create a workspace</Link></p>
        </div>
      </section>
    </main>
  );
}
