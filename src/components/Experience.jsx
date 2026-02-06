import React from 'react';

const Experience = () => {
    const experiences = [
        {
            company: 'Agrilift AI',
            role: 'Software Engineer',
            period: 'Aug 2025 – Present',
            highlights: [
                'Designed and implemented AI Automation workflows using n8n to streamline processes, reduce manual effort, and support intelligent, scalable product operations.',
                'Validated application data by querying and analyzing records in relational databases (MySQL) to ensure accuracy, consistency, and correct data storage across system workflows.',
                'Collaborated with cross-functional teams in Agile sprints, contributing to requirement analysis, feature validation, and data-backed quality assessments to improve release efficiency and user experience.'
            ],
            technologies: ['AI Automation', 'n8n', 'MySQL', 'Agile']
        },
        {
            company: 'U Devs',
            role: 'Web Developer Intern',
            period: 'Jul 2025 – Sep 2025',
            highlights: [
                'Assisted in building and maintaining responsive web applications using HTML, CSS, JavaScript, and React, improving usability and performance.',
                'Collaborated with senior developers to debug, test, and optimize application features, contributing to cleaner and more maintainable code.',
                'Worked in an Agile environment, participating in product development and code reviews to ensure high-quality deliverables.'
            ],
            technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Agile']
        },
        {
            company: 'National Logistics Corporation',
            role: 'ICT Department - Software Developer Intern',
            period: 'Jul 2024 – Sep 2024',
            highlights: [
                'Contributed to the Café Management System by developing and enhancing features using Python, improving system efficiency and functionality.',
                'Gained hands-on experience in Machine Learning, focusing on data preprocessing, data cleaning, and exploratory data analysis (EDA) to enhance data quality for predictive modeling.',
                'Utilized Knowage and Weka for data analysis and visualization, extracting meaningful insights to support business decisions.'
            ],
            technologies: ['Machine Learning', 'EDA', 'Knowage', 'Weka']
        }
    ];

    return (
        <section id="experience" className="min-h-screen py-20 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-5xl font-bold text-center mb-4">
                    Professional <span className="text-gradient">Experience</span>
                </h2>
                <p className="text-gray-400 text-center mb-16 text-lg">
                    Building innovative solutions with cutting-edge technologies
                </p>

                <div className="space-y-8">
                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className="glass rounded-2xl p-8 hover:border-primary-pink transition-all duration-300 animate-slide-up"
                            style={{ animationDelay: `${index * 0.2}s` }}
                        >
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-primary-pink mb-1">{exp.company}</h3>
                                    <p className="text-xl text-gray-300">{exp.role}</p>
                                </div>
                                <span className="text-gray-400 mt-2 md:mt-0">{exp.period}</span>
                            </div>

                            <ul className="space-y-3 mb-6">
                                {exp.highlights.map((highlight, idx) => (
                                    <li key={idx} className="text-gray-300 flex items-start">
                                        <span className="text-primary-pink mr-3 mt-1">▹</span>
                                        <span>{highlight}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-2">
                                {exp.technologies.map((tech, idx) => (
                                    <span
                                        key={idx}
                                        className="px-4 py-2 bg-primary-pink/10 border border-primary-pink/30 rounded-full text-primary-pink text-sm font-semibold hover:bg-primary-pink/20 transition-all duration-300 glow-pink-hover"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
