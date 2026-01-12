import React from 'react';

const Experience = () => {
    return (
        <section id="experience" className="py-20">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12">Experience</h2>
                <div className="max-w-3xl mx-auto space-y-12">

                    {/* Unified Mentor */}
                    <div className="relative pl-8 border-l-2 border-gray-200 dark:border-neutral-800">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600"></div>
                        <div className="mb-1 text-sm text-blue-600 font-semibold">Internship</div>
                        <h3 className="text-xl font-bold">Full Stack Web Development Intern</h3>
                        <div className="text-gray-600 dark:text-gray-400 mb-4">Unified Mentor</div>
                        <ul className="list-disc list-outside ml-4 text-gray-600 dark:text-gray-400 space-y-2">
                            <li>Developed and maintained responsive web applications using HTML, CSS, JavaScript, and React.</li>
                            <li>Collaborated with the team to implement backend functionality and API integrations.</li>
                            <li>Gained hands-on experience in debugging, version control (Git), and modern web development best practices.</li>
                        </ul>
                    </div>

                    {/* Infosys Springboard */}
                    <div className="relative pl-8 border-l-2 border-gray-200 dark:border-neutral-800">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600"></div>
                        <div className="mb-1 text-sm text-blue-600 font-semibold">Virtual Program</div>
                        <h3 className="text-xl font-bold">Ethical Hacking Virtual Program</h3>
                        <div className="text-gray-600 dark:text-gray-400 mb-4">Infosys Springboard</div>
                        <ul className="list-disc list-outside ml-4 text-gray-600 dark:text-gray-400 space-y-2">
                            <li>Acquired fundamental knowledge of cybersecurity principles and ethical hacking methodologies.</li>
                            <li>Learned about vulnerability assessment, network security, and penetration testing tools.</li>
                            <li>Enhanced understanding of how to secure web applications against common threats.</li>
                        </ul>
                    </div>

                </div>            </div>
        </section>
    );
};

export default Experience;
