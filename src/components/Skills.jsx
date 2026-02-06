import React from 'react';

const Skills = () => {
    const skillCategories = [
        {
            category: 'Programming Languages',
            skills: ['C++', 'Java', 'Python', 'JavaScript']
        },
        {
            category: 'Front-End Technologies',
            skills: ['HTML', 'CSS', 'React.js', 'Tailwind CSS', 'Bootstrap']
        },
        {
            category: 'Database',
            skills: ['MySQL', 'MongoDB']
        },
        {
            category: 'Tools & Technologies',
            skills: ['n8n', 'Git', 'Agile', 'Node.js']
        }
    ];

    return (
        <section id="skills" className="min-h-screen py-20 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-5xl font-bold text-center mb-4">
                    Technical <span className="text-gradient">Skills</span>
                </h2>
                <p className="text-gray-400 text-center mb-16 text-lg">
                    Expertise across the full development stack
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                    {skillCategories.map((category, index) => (
                        <div
                            key={index}
                            className="glass rounded-2xl p-8 hover:border-primary-pink transition-all duration-300 animate-slide-up"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <h3 className="text-2xl font-bold text-primary-pink mb-6">
                                {category.category}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill, idx) => (
                                    <span
                                        key={idx}
                                        className="px-5 py-2 bg-gradient-pink text-white rounded-lg font-semibold hover:scale-110 transition-transform duration-300 glow-pink-hover cursor-default"
                                    >
                                        {skill}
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

export default Skills;
