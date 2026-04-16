export default function Navbar() {
    return (
        <>
            {/* TopNavBar */}
            <nav className="fixed top-0 w-full z-50 bg-[#131318]/70 backdrop-blur-xl shadow-[0px_20px_40px_rgba(0,0,0,0.4)]">
                <div className="flex justify-between items-center px-8 py-4 max-w-full mx-auto">
                    <div className="text-xl font-bold tracking-tighter text-white font-headline">
                        HOLYCODE INDIA
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        <a className="hover:text-white transition-colors font-['Space_Grotesk'] tracking-tight text-white font-medium" href="#">Industries</a>
                        <a className="hover:text-white transition-colors font-['Space_Grotesk'] tracking-tight text-white font-medium" href="#">Services</a>
                        <a className="hover:text-white transition-colors font-['Space_Grotesk'] tracking-tight text-white font-medium" href="#">Case Studies</a>
                        <a className="hover:text-white transition-colors font-['Space_Grotesk'] tracking-tight text-white font-medium" href="#">Contact Us</a>
                    </div>
                    <button className="border border-white text-white px-8 py-2 rounded-full font-medium hover:bg-white hover:text-black transition-all duration-300 font-headline uppercase text-xs tracking-widest">BOOK A DEMO</button>
                </div>
            </nav>
        </>
    );
}