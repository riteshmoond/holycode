'use client';

import { useState, useEffect } from 'react';

const slides = [
    {
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80',
        title: 'For a software-defined<br />world',
        description: 'We empower businesses with a sustainable digital advantage through cutting-edge engineering and strategic innovation.'
    },
    {
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80',
        title: 'Innovating the<br />Future',
        description: 'Leveraging AI and Machine Learning to build the next generation of scalable tech solutions across all global markets.'
    },
    {
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80',
        title: 'Seamless Digital<br />Transformation',
        description: 'Accelerate your business with robust enterprise software, tailored for performance and unparalleled growth.'
    },
    {
        image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80',
        title: 'Engineering<br />Excellence',
        description: 'Delivering flawless, high-performance applications with precision-driven code and modern architectural patterns.'
    }
];

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

    return (
        <>
            {/* Hero Slider Section */}
            <section className="relative overflow-hidden h-[70vh]">
                <div className="relative h-full w-full">
                    {slides.map((slide, index) => (
                        <div 
                            key={index} 
                            className={`absolute inset-0 transition-opacity duration-1000 z-10 slide ${
                                currentSlide === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
                            }`}
                        >
                            <div className="absolute inset-0 z-[-1]">
                                <img 
                                    alt={`Hero Slide ${index + 1}`} 
                                    className="w-full h-full object-cover" 
                                    src={slide.image} 
                                />
                                <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-[#131318]/50 via-black/20 to-black/40"></div>
                            </div>
                            <div className="container mx-auto px-8 h-full flex flex-col justify-center relative z-20">
                                <div className="max-w-4xl">
                                    <h1 
                                        className="text-4xl md:text-6xl font-headline font-bold text-white leading-[1.1] tracking-tighter mb-8"
                                        dangerouslySetInnerHTML={{ __html: slide.title }}
                                    />
                                    <p className="text-xl md:text-2xl text-on-surface-variant max-w-2xl font-body leading-relaxed mb-12 text-gray-200">
                                        {slide.description}
                                    </p>
                                    <div className="flex flex-wrap gap-6 items-center">
                                        <button className="border border-white text-white px-10 py-3 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
                                            Learn More
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    <div className="absolute top-1/2 -translate-y-1/2 left-12 z-30">
                        <button 
                            onClick={prevSlide}
                            className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-300"
                        >
                            <span className="material-symbols-outlined !text-xl">chevron_left</span>
                        </button>
                    </div>
                    <div className="absolute top-1/2 -translate-y-1/2 right-12 z-30">
                        <button 
                            onClick={nextSlide}
                            className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-300"
                        >
                            <span className="material-symbols-outlined !text-xl">chevron_right</span>
                        </button>
                    </div>
                    
                    <div className="absolute bottom-16 left-0 w-full z-30 px-8">
                        <div className="container mx-auto flex justify-center gap-4">
                            {slides.map((_, index) => (
                                <div 
                                    key={index}
                                    onClick={() => setCurrentSlide(index)}
                                    className={`w-24 slider-progress-line cursor-pointer ${currentSlide === index ? 'active-indicator' : ''}`}
                                >
                                    <div 
                                        className="slider-progress-fill" 
                                        style={{ width: currentSlide === index ? '100%' : '0%', transition: 'width 0.5s ease-in-out' }}
                                    ></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}