import React from 'react';

const Hero = () => {
    return (
        <section id="about" className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-radial from-primary-pink/10 via-dark to-dark"></div>

            {/* Floating orbs */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-primary-pink/20 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary-pink-dark/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <div className="animate-fade-in">
                    <h1 className="text-6xl md:text-8xl font-bold mb-6">
                        Hi, I'm <span className="text-gradient">Shamail Imran</span>
                    </h1>
                    <p className="text-2xl md:text-3xl text-gray-300 mb-4">
                        NUST Graduate | Software Engineer | AI Automation
                    </p>
                    <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
                        Building intelligent solutions with React, AI workflows, and full-stack development.
                        Passionate about automation, data-driven insights, and creating impactful user experiences.
                    </p>

                    <div className="flex gap-4 justify-center items-center flex-wrap">
                        <a
                            href="#contact"
                            className="px-8 py-3 bg-gradient-pink text-white rounded-lg font-semibold hover:scale-105 transition-transform duration-300 glow-pink-hover"
                        >
                            Get In Touch
                        </a>
                      {/*
                       <a
                            href="#experience"
                            className="px-8 py-3 glass text-white rounded-lg font-semibold hover:border-primary-pink transition-all duration-300"
                        >
                            View My Work
                        </a> 
                        */}
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <svg className="w-6 h-6 text-primary-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>
        </section>
    );
};

export default Hero;
