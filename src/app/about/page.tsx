import PublicNav from "@/components/PublicNav";
export default function AboutPage() {
  return (
    <div>
      <PublicNav />
      <main className="bg-white">
        <section className="bg-[#f4fafb] px-5 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#337480]">About Us</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-[#203b40] md:text-6xl">Focused on accurate diagnostic care</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600">Ajwa Diagnostic Center provides organized laboratory and diagnostic services with an emphasis on patient privacy, dependable turnaround, and clear communication.</p>
          </div>
        </section>
        <section className="mx-auto grid max-w-7xl gap-6 px-5 py-20 md:grid-cols-2 lg:px-8">
          <article className="rounded-3xl border border-[#e7eeed] bg-white p-8 shadow-[0_12px_40px_rgba(32,59,64,.06)]"><p className="text-xs font-bold uppercase tracking-widest text-[#337480]">01</p><h2 className="mt-4 text-3xl font-bold text-[#203b40]">Our Mission</h2><p className="mt-4 leading-7 text-slate-600">Deliver reliable diagnostic information that supports better healthcare decisions.</p></article>
          <article className="rounded-3xl border border-[#dceae8] bg-[#eaf3f2] p-8"><p className="text-xs font-bold uppercase tracking-widest text-[#337480]">02</p><h2 className="mt-4 text-3xl font-bold text-[#203b40]">Our Vision</h2><p className="mt-4 leading-7 text-slate-600">Become a trusted, accessible center for high-quality diagnostic services.</p></article>
        </section>
      </main>
    </div>
  );
}
