export default function ProjectSection() {
    return (
        <>

  {/* Project Showcase Section - MOVED AND UPDATED STYLE */ }
  <section className="py-24 bg-surface-container-low/30 relative overflow-hidden">
    <div className="container mx-auto px-8 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-white mb-6 tracking-tight">Project Showcase</h2>
          <p className="text-on-surface-variant text-lg">Exploring our most impactful digital transformations and technical breakthroughs.</p>
        </div>
        <div className="text-secondary font-label text-xs tracking-[0.3em] uppercase pb-2">Case Studies // 2024</div>
      </div>

      <div className="relative min-h-[500px] flex items-center">
        {/* Navigation Arrows - CIRCULAR OUTLINE STYLE LIKE HERO */}
        <div className="absolute inset-y-0 left-0 flex items-center z-30 pointer-events-none md:-left-12">
          <button className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-300 pointer-events-auto bg-surface/40 backdrop-blur-sm">
            <span className="material-symbols-outlined !text-2xl">chevron_left</span>
          </button>
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center z-30 pointer-events-none md:-right-12">
          <button className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-300 pointer-events-auto bg-surface/40 backdrop-blur-sm">
            <span className="material-symbols-outlined !text-2xl">chevron_right</span>
          </button>
        </div>

        {/* Projects Container */}
        <div className="w-full">
          <div className="flex gap-8 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-20">
            {/* Project Card 1 */}
            <div className="flex-none w-full md:w-[45%] lg:w-[31%] snap-start group relative overflow-hidden bg-surface-container border border-outline-variant/10 hover:border-primary/50 transition-all duration-500 rounded-xl">
              <div className="aspect-[16/10] overflow-hidden">
                <img alt="FinStream Core" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKpPsOqzosExSXyaGExzSGDDf3aPdPEX3pz7O9IQjnmtQ9EoGSmACQH53o3UIL4d2BgKNVVVdq5HNty8A7RK7QUH2a5WivxblfSlpvMysFaQEHd8773SQy0O2Y2mIMfsfu13dZZwpCOZJSWhlI7nvKHtEEMbUSyqeR9-t-ctOFGuiC0j7omM1-7PMloZo26FLUzJTU4GYoKIs1apHKbA_PrIBZwjmx0j-B6ewzULrd203W-rKTK3oS2pG33Dc4TMJBwqvh0PVfcy1y" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-headline font-bold text-white mb-3 group-hover:text-primary transition-colors">FinStream Core</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Architecting a high-frequency trading engine with sub-millisecond latency for global markets.</p>
                <a className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest group/link" href="#">
                  View Project
                  <span className="material-symbols-outlined !text-sm group-hover/link:translate-x-1 transition-transform">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Project Card 2 */}
            <div className="flex-none w-full md:w-[45%] lg:w-[31%] snap-start group relative overflow-hidden bg-surface-container border border-outline-variant/10 hover:border-primary/50 transition-all duration-500 rounded-xl">
              <div className="aspect-[16/10] overflow-hidden">
                <img alt="LogiBrain AI" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQAdHmTe1fikUMyO9rCfqauqVrrry1U4wqlCklBOaPK4K0PRpPPu-DESO7ozjCZz9GG0HW_BK2skyN_lNvJUdLLhNXcwliLLagwuxJdOKFKiJYSGQ72Mh-ppi4CzKYNmQFGhoIEnK8Xx-4X9wtQ9rPUE50orZaPJYDo_Cz_zia4LcUqqgT_pbg3qLvLrmUmS6tKGMc8KmUVS0AcPwmNWZWgwRKHhXG4La3VWfBfEyt18rAfH_K-0Qy-s-zN4VeRxBYGkLmkkztGv6m" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-headline font-bold text-white mb-3 group-hover:text-primary transition-colors">LogiBrain AI</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Implementing AI-driven route optimization reducing carbon footprint for major logistics providers.</p>
                <a className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest group/link" href="#">
                  View Project
                  <span className="material-symbols-outlined !text-sm group-hover/link:translate-x-1 transition-transform">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Project Card 3 */}
            <div className="flex-none w-full md:w-[45%] lg:w-[31%] snap-start group relative overflow-hidden bg-surface-container border border-outline-variant/10 hover:border-primary/50 transition-all duration-500 rounded-xl">
              <div className="aspect-[16/10] overflow-hidden">
                <img alt="OmniCloud Retail" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdKhGcqdOfOPL1K4g5UO0hhpDZSfPvePaX-poOv2QZNt0gWz8uLAE5vFlXRUK5tnyuiV8Ojpei2oYOqu2HHDvaWK6jFnF9Oz4wRGLZiEYBO1GkFuXqejuA4rWRX6ceiTsx3rAecD1SKoKsaA-U77-2XHUn7CR1Qy1EngI9eQYcpXvaw71DeIWxT0k5ZOGp6b8mvd1ReV-Zrf88_eWUTmsNZryHvsZklj9tZxfLFQvrS6aMWo9zztW7cfz0ceckAK50757waRBQxElh" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-headline font-bold text-white mb-3 group-hover:text-primary transition-colors">OmniCloud Retail</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Scaling global e-commerce infrastructure to handle 50M+ concurrent users during peak events.</p>
                <a className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest group/link" href="#">
                  View Project
                  <span className="material-symbols-outlined !text-sm group-hover/link:translate-x-1 transition-transform">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Indicators - CENTERED BOTTOM LIKE HERO */}
        <div className="absolute bottom-4 left-0 w-full z-30 flex justify-center gap-4">
          <div className="w-16 slider-progress-line active-indicator">
            <div className="slider-progress-fill" style={{ width: '33%' }}></div>
          </div>
          <div className="w-16 slider-progress-line">
            <div className="slider-progress-fill"></div>
          </div>
          <div className="w-16 slider-progress-line">
            <div className="slider-progress-fill"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
        </>
    );
}