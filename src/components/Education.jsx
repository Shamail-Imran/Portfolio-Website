import React from 'react';

const Education = () => {
    return (
        <section className="py-20 px-6 bg-dark-lighter">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl font-bold text-center mb-16">
                    <span className="text-gradient">Education</span>
                </h2>

                <div className="glass rounded-2xl p-8 hover:border-primary-pink transition-all duration-300 animate-slide-up">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                        <div>
                            <h3 className="text-3xl font-bold text-primary-pink mb-2">
                                BE Software Engineering
                            </h3>
                            <p className="text-xl text-gray-300 mb-2">
                                National University of Science and Technology (NUST)
                            </p>
                            <p className="text-gray-400">Islamabad, Pakistan</p>
                        </div>
                        <span className="text-2xl font-bold text-gradient mt-4 md:mt-0">2025</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
