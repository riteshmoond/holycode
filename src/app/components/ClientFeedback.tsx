export default function ClientFeedback() {
    return (
        <>

  {/* Client Feedback Section */ }
  <section className="py-24 relative overflow-hidden">
    <div className="fixed inset-0 grid-overlay pointer-events-none z-0"></div>
    <div className="container mx-auto px-8 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-white mb-6 tracking-tight">What Our Clients Say</h2>
          <p className="text-on-surface-variant text-lg">Trust from industry leaders built through consistent excellence and technical precision.</p>
        </div>
        <div className="text-secondary font-label text-xs tracking-[0.3em] uppercase pb-2">Client Testimonials // 2024</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Testimonial Card 1 */}
        <div className="bg-surface-container-high p-8 border border-outline-variant/10 hover:border-primary/40 transition-all group relative">
          <span className="material-symbols-outlined text-primary text-4xl mb-6 opacity-30 group-hover:opacity-100 transition-opacity">format_quote</span>
          <p className="text-on-surface-variant text-lg mb-10 leading-relaxed italic">
            &quot;Holycode transformed our legacy architecture into a modular powerhouse. Their engineering depth is truly unmatched in the Asian market.&quot;
          </p>
          <div className="flex items-center gap-4 border-t border-white/5 pt-8">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
              <span className="material-symbols-outlined text-primary text-xl">person</span>
            </div>
            <div>
              <h4 className="text-white font-headline font-bold text-sm tracking-tight">Alexander Chen</h4>
              <p className="text-on-surface-variant text-xs uppercase tracking-widest mt-1">CTO, NexGen FinTech</p>
            </div>
          </div>
        </div>

        {/* Testimonial Card 2 */}
        <div className="bg-surface-container-high p-8 border border-outline-variant/10 hover:border-primary/40 transition-all group relative">
          <span className="material-symbols-outlined text-primary text-4xl mb-6 opacity-30 group-hover:opacity-100 transition-opacity">format_quote</span>
          <p className="text-on-surface-variant text-lg mb-10 leading-relaxed italic">
            &quot;The AI-driven supply chain solution they built for us reduced operational overhead by 40% within the first six months. Exceptional delivery.&quot;
          </p>
          <div className="flex items-center gap-4 border-t border-white/5 pt-8">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
              <span className="material-symbols-outlined text-primary text-xl">engineering</span>
            </div>
            <div>
              <h4 className="text-white font-headline font-bold text-sm tracking-tight">Sarah Mitchell</h4>
              <p className="text-on-surface-variant text-xs uppercase tracking-widest mt-1">VP Ops, Global Logistics Co.</p>
            </div>
          </div>
        </div>

        {/* Testimonial Card 3 */}
        <div className="bg-surface-container-high p-8 border border-outline-variant/10 hover:border-primary/40 transition-all group relative">
          <span className="material-symbols-outlined text-primary text-4xl mb-6 opacity-30 group-hover:opacity-100 transition-opacity">format_quote</span>
          <p className="text-on-surface-variant text-lg mb-10 leading-relaxed italic">
            &quot;From UI design to backend scalability, the Holycode team operates with a level of precision that we&apos;ve rarely seen in external partners.&quot;
          </p>
          <div className="flex items-center gap-4 border-t border-white/5 pt-8">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
              <span className="material-symbols-outlined text-primary text-xl">design_services</span>
            </div>
            <div>
              <h4 className="text-white font-headline font-bold text-sm tracking-tight">Vikram Malhotra</h4>
              <p className="text-on-surface-variant text-xs uppercase tracking-widest mt-1">Founder, RetailScale</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
        </>
    );
}