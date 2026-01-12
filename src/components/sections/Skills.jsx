import React from 'react';

const Skills = () => {
    const customSkills = [
        { title: "Backend", skills: ["Java (Core, OOP)", "Spring Boot", "REST APIs", "Spring Security"] },
        { title: "Frontend", skills: ["HTML5", "CSS3", "JavaScript"] },
        { title: "Database", skills: ["MySQL", "SQL"] },
        { title: "Tools & Concepts", skills: ["Git", "API Integration", "Basic Security"] }
    ];

    return (
        <section id="skills" className="py-20">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12">Technical Skills</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {customSkills.map((category, index) => (
                        <div key={index} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 p-6 rounded-xl hover:shadow-lg transition-shadow">
                            <h3 className="text-xl font-semibold mb-4 text-blue-600">{category.title}</h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, idx) => (
                                    <span key={idx} className="bg-gray-100 dark:bg-neutral-800 text-sm px-3 py-1 rounded-full">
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
