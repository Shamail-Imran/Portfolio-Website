import React from 'react';

const Contact = () => {
    const contactInfo = [
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            label: 'Email',
            value: 'shamail.imran.013@gmail.com',
            link: 'mailto:shamail.imran.013@gmail.com'
        },
        /*
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            ),
            label: 'Phone',
            value: '+92 333 6912168',
            link: 'tel:+923336912168'
        }, */
        {
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            ),
            label: 'LinkedIn',
            value: 'shamailimran.linkedin',
            link: 'https://linkedin.com/in/shamailimran'
        },
        /*
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            label: 'Location',
            value: 'Rawalpindi, Pakistan',
            link: null
        } */
    ];

    return (
        <section id="contact" className="min-h-screen py-20 px-6 flex items-center">
            <div className="max-w-5xl mx-auto w-full">
                <h2 className="text-5xl font-bold text-center mb-4">
                    Get In <span className="text-gradient">Touch</span>
                </h2>
                <p className="text-gray-400 text-center mb-16 text-lg">
                    Let's connect and build something amazing together
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                    {contactInfo.map((info, index) => (
                        <a
                            key={index}
                            href={info.link || '#'}
                            target={info.link?.startsWith('http') ? '_blank' : undefined}
                            rel={info.link?.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className={`glass rounded-2xl p-6 hover:border-primary-pink transition-all duration-300 animate-slide-up group ${info.link ? 'cursor-pointer' : 'cursor-default'
                                }`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="flex items-start gap-4">
                                <div className="text-primary-pink group-hover:scale-110 transition-transform duration-300">
                                    {info.icon}
                                </div>
                                <div>
                                    <h3 className="text-gray-400 text-sm mb-1">{info.label}</h3>
                                    <p className="text-white text-lg font-semibold group-hover:text-primary-pink transition-colors">
                                        {info.value}
                                    </p>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-gray-400">
                        © 2026 Shamail Imran. Built with React & Tailwind CSS
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
