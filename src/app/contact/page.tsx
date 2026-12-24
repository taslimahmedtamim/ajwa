import PublicNav from "@/components/PublicNav";
export default function ContactPage() {
  return (
    <div>
      <PublicNav />
      <main className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#337480]">Contact</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight text-[#203b40]">Get in touch</h1>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <section className="rounded-3xl border border-slate-100 p-8 shadow-[0_12px_40px_rgba(18,57,74,.06)]">
            <h2 className="text-2xl font-bold text-[#203b40]">Ajwa Diagnostic Center</h2>
            <p className="mt-5 leading-8 text-slate-600">Dhaka, Bangladesh<br />Phone: +880 1700-000000<br />Email: info@ajwa.test</p>
            <div className="mt-7 grid h-64 place-items-center rounded-2xl bg-[#edf4f7] text-sm text-slate-500">Google Maps location</div>
          </section>
          <form className="grid gap-4 rounded-3xl border border-slate-100 p-8 shadow-[0_12px_40px_rgba(18,57,74,.06)]">
            <input className="rounded-xl border border-slate-200 px-4 py-3.5 outline-none focus:border-[#337480]" placeholder="Your name" required />
            <input className="rounded-xl border border-slate-200 px-4 py-3.5 outline-none focus:border-[#337480]" type="email" placeholder="Email address" required />
            <textarea className="min-h-36 rounded-xl border border-slate-200 px-4 py-3.5 outline-none focus:border-[#337480]" placeholder="How can we help?" required />
            <button className="rounded-full bg-[#337480] px-5 py-3.5 font-bold text-white hover:bg-[#285e67]" type="submit">Send Message</button>
          </form>
        </div>
      </main>
    </div>
  );
}
