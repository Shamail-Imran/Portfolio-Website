import React from 'react';

const Projects = () => {
    const projects = [
        {
            name: 'LegalBot',
            subtitle: 'AI Powered Legal Assistant',
            description: 'Developed an AI-driven legal assistant offering intelligent document creation, AI-powered legal consultations, and automated proofreading. Utilizes vector embeddings via Pinecone for efficient legal data retrieval and PostgreSQL (NeonDB) for chat history storage.',
            technologies: ['Next.js', 'Tailwind CSS', 'ShadCN', 'Node.js', 'Groq API', 'Pinecone', 'NeonDB', 'Clerk', 'Stripe'],
            highlights: ['Vector Embeddings', 'AI Consultations', 'Secure Payments']
        },
        {
            name: 'DineTime',
            subtitle: 'Restaurant Reservation App',
            description: 'Developed a full-stack restaurant reservation system, enabling users to book tables seamlessly. Designed a responsive and intuitive UI for an efficient reservation experience with robust backend logic.',
            technologies: ['React.js', 'Express.js', 'MongoDB', 'Node.js'],
            highlights: ['Real-time Booking', 'Responsive Design', 'Full-Stack']
        },
        {
            name: 'StockWise',
            subtitle: 'Inventory Management System',
            description: 'Developed a robust inventory management system to streamline stock tracking and customer record management. Integrated MySQL for secure data storage, ensuring accurate and real-time inventory monitoring.',
            technologies: ['Java', 'JavaFX', 'MySQL', 'JDBC'],
            highlights: ['Real-time Tracking', 'Database Integration', 'Intuitive UI']
        }
    ];

    return (
        <section id="projects" className="min-h-screen py-20 px-6 bg-dark-lighter">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-5xl font-bold text-center mb-4">
                    Featured <span className="text-gradient">Projects</span>
                </h2>
                <p className="text-gray-400 text-center mb-16 text-lg">
                    Showcasing innovative solutions and technical expertise
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="glass rounded-2xl p-6 hover:border-primary-pink transition-all duration-300 hover:scale-105 animate-slide-up group"
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >
                            <div className="mb-4">
                                <h3 className="text-2xl font-bold text-primary-pink mb-1 group-hover:text-gradient transition-all">
                                    {project.name}
                                </h3>
                                <p className="text-sm text-gray-400 italic">{project.subtitle}</p>
                            </div>

                            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                                {project.description}
                            </p>

                            <div className="mb-4 flex flex-wrap gap-2">
                                {project.highlights.map((highlight, idx) => (
                                    <span
                                        key={idx}
                                        className="px-3 py-1 bg-primary-pink/20 rounded-full text-primary-pink text-xs font-semibold"
                                    >
                                        {highlight}
                                    </span>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech, idx) => (
                                    <span
                                        key={idx}
                                        className="px-2 py-1 bg-white/5 border border-white/10 rounded text-gray-400 text-xs hover:border-primary-pink/50 transition-all"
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

export default Projects;
