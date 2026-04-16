export default function Expertise() {
    return (
        <>
  {/* Expertise Section */ }
  <section className="py-20 md:py-24">
    <div className="container mx-auto px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-white mb-6 tracking-tight">Our Expertise</h2>
          <p className="text-on-surface-variant text-lg">Harness the power of modern engineering to rebuild your enterprise for the digital era.</p>
        </div>
        <div className="text-secondary font-label text-xs tracking-[0.3em] uppercase pb-2">Technical Capabilities // 2024</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-collapse">
        <div className="bg-surface-container-high p-12 border border-outline-variant/10 hover:bg-surface-container-highest transition-all group">
          <span className="material-symbols-outlined text-primary text-4xl mb-8 group-hover:scale-110 transition-transform">cloud</span>
          <h3 className="text-2xl font-headline font-bold text-white mb-4">Cloud Solutions</h3>
          <p className="text-on-surface-variant mb-8 leading-relaxed">Scalable architecture and seamless migration strategies for cloud-native infrastructure.</p>
          <a className="text-primary font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform" href="#">
            Learn More <span className="material-symbols-outlined text-sm">arrow_outward</span>
          </a>
        </div>
        <div className="bg-surface-container-high p-12 border border-outline-variant/10 hover:bg-surface-container-highest transition-all group">
          <span className="material-symbols-outlined text-primary text-4xl mb-8 group-hover:scale-110 transition-transform">analytics</span>
          <h3 className="text-2xl font-headline font-bold text-white mb-4">Data Analytics</h3>
          <p className="text-on-surface-variant mb-8 leading-relaxed">Extracting actionable intelligence through advanced data processing and visualization.</p>
          <a className="text-primary font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform" href="#">
            Learn More <span className="material-symbols-outlined text-sm">arrow_outward</span>
          </a>
        </div>
        <div className="bg-surface-container-high p-12 border border-outline-variant/10 hover:bg-surface-container-highest transition-all group">
          <span className="material-symbols-outlined text-primary text-4xl mb-8 group-hover:scale-110 transition-transform">devices</span>
          <h3 className="text-2xl font-headline font-bold text-white mb-4">Front-end Development</h3>
          <p className="text-on-surface-variant mb-8 leading-relaxed">Crafting immersive digital experiences with high-performance modern web technologies.</p>
          <a className="text-primary font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform" href="#">
            Learn More <span className="material-symbols-outlined text-sm">arrow_outward</span>
          </a>
        </div>
        <div className="bg-surface-container-high p-12 border border-outline-variant/10 hover:bg-surface-container-highest transition-all group">
          <span className="material-symbols-outlined text-primary text-4xl mb-8 group-hover:scale-110 transition-transform">smart_toy</span>
          <h3 className="text-2xl font-headline font-bold text-white mb-4">Intelligent Automation</h3>
          <p className="text-on-surface-variant mb-8 leading-relaxed">Streamlining complex workflows with AI-driven process optimization and robotics.</p>
          <a className="text-primary font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform" href="#">
            Learn More <span className="material-symbols-outlined text-sm">arrow_outward</span>
          </a>
        </div>
        <div className="bg-surface-container-high p-12 border border-outline-variant/10 hover:bg-surface-container-highest transition-all group">
          <span className="material-symbols-outlined text-primary text-4xl mb-8 group-hover:scale-110 transition-transform">update</span>
          <h3 className="text-2xl font-headline font-bold text-white mb-4">Legacy Modernization</h3>
          <p className="text-on-surface-variant mb-8 leading-relaxed">Transforming outdated systems into modular, future-ready digital platforms.</p>
          <a className="text-primary font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform" href="#">
            Learn More <span className="material-symbols-outlined text-sm">arrow_outward</span>
          </a>
        </div>
        <div className="bg-primary/5 p-12 border border-primary/10 flex flex-col justify-center items-center text-center">
          <h3 className="text-xl font-headline font-bold text-white mb-4 italic">Custom Solutions?</h3>
          <button className="text-on-primary-fixed bg-primary px-6 py-3 rounded-md font-bold text-sm">Inquire Now</button>
        </div>
      </div>
    </div>
  </section>
        </>
    );
}