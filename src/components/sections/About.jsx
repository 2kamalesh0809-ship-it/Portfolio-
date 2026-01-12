import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-20 bg-gray-50 dark:bg-neutral-900/50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
                <div className="max-w-3xl mx-auto">
                    <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-center">
                        I am a motivated B.Tech Information Technology graduate with a strong foundation in web development and software engineering.
                        My technical journey is driven by a passion for creating efficient and scalable digital solutions.
                        Through rigorous academic projects and a hands-on internship, I have honed my skills in full-stack technologies and problem-solving,
                        preparing me to contribute effectively to innovative software teams.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
