import React from 'react';
import { Github } from 'lucide-react';
import { motion } from 'framer-motion';

const Projects = () => {
    const projects = [
        {
            title: "Online Banking Management System",
            description: "A secure web application featuring role-based authentication, user transaction handling, and account management.",
            features: ["Secure Login", "Role-based Access", "Transaction History", "Account Management"],
            tags: ["Java", "Spring Boot", "MySQL", "HTML/CSS/JS"],
            image: "/projects/banking.png",
            github: "#"
        },
        {
            title: "Student Management System",
            description: "An efficient system to manage student records, track attendance, and monitor academic performance.",
            features: ["Student Records", "Attendance Tracking", "Grade Management"],
            tags: ["Java", "Spring Boot", "MySQL", "HTML/CSS"],
            image: "/projects/student.png",
            github: "#"
        },
        {
            title: "Personal Portfolio Website",
            description: "A responsive personal website with interactive navigation to showcase skills and projects.",
            features: ["Responsive Design", "Interactive UI", "Dark Mode"],
            tags: ["HTML", "CSS", "JavaScript"],
            image: "/projects/portfolio.png",
            github: "#"
        }
    ];

    return (
        <section id="projects" className="py-20 bg-gray-50 dark:bg-neutral-900/50">
            <div className="container mx-auto px-4">
                <motion.h2
                    className="text-3xl font-bold text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Featured Projects
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="bg-white dark:bg-neutral-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                    <span className="text-white text-sm font-medium">View Details</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm line-clamp-3">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag, idx) => (
                                        <span key={idx} className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-neutral-700 rounded">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-4">
                                    <a href={project.github} className="flex items-center gap-1 text-sm font-medium hover:text-blue-600 transition-colors">
                                        <Github size={16} /> Code
                                    </a>

                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
