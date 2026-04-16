export default function Services() {
    return (
        <>

  {/* Our Services Section */ }
  <section className="mesh-background relative py-24 min-h-[600px] flex items-center">
    <div className="absolute inset-0 bg-black/40 z-0"></div>
    <div className="container mx-auto px-8 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
        {/* Title Column */}
        <div className="lg:col-span-4">
          <h2 className="text-5xl md:text-6xl font-headline font-bold text-white tracking-tight">Industry We Serve</h2>
        </div>
        {/* Services Grid Column */}
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {/* Service 1 */}
            <div className="border-t border-white/40 pt-6 group cursor-pointer">
              <h3 className="text-xl font-headline font-bold text-white mb-4 flex items-center gap-2 group-hover:text-primary transition-colors">
                Data Analytics <span className="text-2xl font-light">&gt;</span>
              </h3>
              <p className="text-white/80 text-sm leading-relaxed max-w-sm">
                Benefit from our expertise in data analytics to address any business challenge with meaningful insights
              </p>
            </div>
            {/* Service 2 */}
            <div className="border-t border-white/40 pt-6 group cursor-pointer">
              <h3 className="text-xl font-headline font-bold text-white mb-4 flex items-center gap-2 group-hover:text-primary transition-colors">
                Design <span className="text-2xl font-light">&gt;</span>
              </h3>
              <p className="text-white/80 text-sm leading-relaxed max-w-sm">
                Create digital products that add business value and enhance customer experiences
              </p>
            </div>
            {/* Service 3 */}
            <div className="border-t border-white/40 pt-6 group cursor-pointer">
              <h3 className="text-xl font-headline font-bold text-white mb-4 flex items-center gap-2 group-hover:text-primary transition-colors">
                Software Engineering <span className="text-2xl font-light">&gt;</span>
              </h3>
              <p className="text-white/80 text-sm leading-relaxed max-w-sm">
                Leverage the best software engineering capabilities to build bespoke and secure solutions
              </p>
            </div>
            {/* Service 4 */}
            <div className="border-t border-white/40 pt-6 group cursor-pointer">
              <h3 className="text-xl font-headline font-bold text-white mb-4 flex items-center gap-2 group-hover:text-primary transition-colors">
                QA Automation <span className="text-2xl font-light">&gt;</span>
              </h3>
              <p className="text-white/80 text-sm leading-relaxed max-w-sm">
                Speed up your production cycle and make it more cost-efficient with advanced testing capabilities
              </p>
            </div>
            {/* Service 5 */}
            <div className="border-t border-white/40 pt-6 group cursor-pointer">
              <h3 className="text-xl font-headline font-bold text-white mb-4 flex items-center gap-2 group-hover:text-primary transition-colors">
                Legacy Modernization <span className="text-2xl font-light">&gt;</span>
              </h3>
              <p className="text-white/80 text-sm leading-relaxed max-w-sm">
                Be the game changer and establish a thriving business fully adapted to the software-defined environment
              </p>
            </div>
            {/* Service 6 */}
            <div className="border-t border-white/40 pt-6 group cursor-pointer">
              <h3 className="text-xl font-headline font-bold text-white mb-4 flex items-center gap-2 group-hover:text-primary transition-colors">
                Intelligent Automation <span className="text-2xl font-light">&gt;</span>
              </h3>
              <p className="text-white/80 text-sm leading-relaxed max-w-sm">
                Enhance operational efficiency and ensure measurable business outcomes with advanced automation services
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
        </>
    );
}