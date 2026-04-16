export default function Footer() {
    return (
        <>
  {/* Footer */ }
  <footer className="border-t border-white/5 w-full font-body pt-20 pb-8 overflow-hidden footer-glow">
    <div className="max-w-[1440px] mx-auto px-8 md:px-12 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8 mb-20">
        <div className="md:col-span-3 space-y-8">
          <div>
            <h2 className="text-xl font-bold tracking-tighter text-white font-headline mb-4 uppercase">Enable your digital<br />advantage with Holycode</h2>
            <button className="border border-white text-white px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">Connect with us</button>
          </div>
          <div className="flex gap-4">
            <a className="text-white/60 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined !text-xl">facebook</span></a>
            <a className="text-white/60 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined !text-xl">video_library</span></a>
            <a className="text-white/60 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined !text-xl">alternate_email</span></a>
            <a className="text-white/60 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined !text-xl">work</span></a>
          </div>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-white font-bold text-[11px] uppercase tracking-[0.2em] mb-8 font-headline">Holycode India</h4>
          <ul className="space-y-4">
            <li><a className="text-on-surface-variant/80 hover:text-white transition-colors text-xs font-medium" href="#">About Us</a></li>
            <li><a className="text-on-surface-variant/80 hover:text-white transition-colors text-xs font-medium" href="#">Careers</a></li>
            <li><a className="text-on-surface-variant/80 hover:text-white transition-colors text-xs font-medium" href="#">Contact Us</a></li>
            <li><a className="text-on-surface-variant/80 hover:text-white transition-colors text-xs font-medium" href="#">Events</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-white font-bold text-[11px] uppercase tracking-[0.2em] mb-8 font-headline">Services</h4>
          <ul className="space-y-4">
            <li><a className="text-on-surface-variant/80 hover:text-white transition-colors text-xs font-medium" href="#">Cloud Solutions</a></li>
            <li><a className="text-on-surface-variant/80 hover:text-white transition-colors text-xs font-medium" href="#">Data Analytics</a></li>
            <li><a className="text-on-surface-variant/80 hover:text-white transition-colors text-xs font-medium" href="#">Design</a></li>
            <li><a className="text-on-surface-variant/80 hover:text-white transition-colors text-xs font-medium" href="#">Software Engineering</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-white font-bold text-[11px] uppercase tracking-[0.2em] mb-8 font-headline">Industries</h4>
          <ul className="space-y-4">
            <li><a className="text-on-surface-variant/80 hover:text-white transition-colors text-xs font-medium" href="#">Automotive</a></li>
            <li><a className="text-on-surface-variant/80 hover:text-white transition-colors text-xs font-medium" href="#">Banking</a></li>
            <li><a className="text-on-surface-variant/80 hover:text-white transition-colors text-xs font-medium" href="#">Consumer Goods</a></li>
            <li><a className="text-on-surface-variant/80 hover:text-white transition-colors text-xs font-medium" href="#">Healthcare</a></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-6">
          <h4 className="text-white font-bold text-[11px] uppercase tracking-[0.2em] font-headline">Newsletter</h4>
          <p className="text-on-surface-variant/70 text-xs">Stay up to date with the latest innovations.</p>
          <div className="flex bg-[#1b1b20] border-b border-white/20">
            <input className="bg-transparent text-xs text-white px-4 py-3 w-full focus:outline-none placeholder:text-white/20" placeholder="Email Address" type="email" />
            <button className="bg-primary px-4 py-3 text-on-primary-fixed hover:bg-primary/80 transition-colors">
              <span className="material-symbols-outlined !text-sm">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/40 font-body text-[10px] uppercase tracking-widest">© 2024 HOLYCODE INDIA, A PARTNER TECHNOLOGY COMPANY. ALL RIGHTS RESERVED.</p>
        <div className="flex flex-wrap justify-center gap-6">
          <a className="text-white/40 hover:text-white transition-colors text-[10px] uppercase tracking-widest" href="#">Privacy Policy</a>
          <a className="text-white/40 hover:text-white transition-colors text-[10px] uppercase tracking-widest" href="#">Terms of Use</a>
        </div>
      </div>
    </div>

    <div className="fixed bottom-6 right-6 z-50">
      <button className="w-10 h-10 bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center rounded-sm">
        <span className="material-symbols-outlined text-white/50">expand_less</span>
      </button>
    </div>
  </footer>
        </>
    );
}