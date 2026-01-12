import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Download } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-gray-50 dark:bg-neutral-900/50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12">Get In Touch</h2>
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold">Let's Connect</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>

                        <a href="/resume.pdf" className="inline-flex items-center gap-2 px-5 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors font-medium">
                            <Download size={18} />
                            Download Resume
                        </a>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-gray-700 dark:text-gray-300">
                                <div className="p-3 bg-white dark:bg-neutral-800 rounded-lg shadow-sm">
                                    <Mail size={20} className="text-blue-600" />
                                </div>
                                <span>2kamalesh@gmail.com</span>
                            </div>
                            <div className="flex items-center gap-4 text-gray-700 dark:text-gray-300">
                                <div className="p-3 bg-white dark:bg-neutral-800 rounded-lg shadow-sm">
                                    <Phone size={20} className="text-blue-600" />
                                </div>
                                <span>+91 88254 22465</span>
                            </div>
                            <div className="flex items-center gap-4 text-gray-700 dark:text-gray-300">
                                <div className="p-3 bg-white dark:bg-neutral-800 rounded-lg shadow-sm">
                                    <MapPin size={20} className="text-blue-600" />
                                </div>
                                <span>Chennai, Tamil Nadu</span>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <a href="https://www.linkedin.com/in/kamalesh-kumar-m-s-b47019309/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-neutral-800 rounded-lg hover:text-blue-600 transition-colors shadow-sm" aria-label="LinkedIn">
                                <Linkedin size={24} />
                            </a>

                        </div>
                    </div>

                    <form className="bg-white dark:bg-neutral-800 p-8 rounded-xl shadow-lg space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                            <input type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Your Name" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                            <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="your@email.com" />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                            <textarea id="message" rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Your message..."></textarea>
                        </div>
                        <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                            Send Message
                        </button>
                    </form>

                </div>
            </div>
        </section>
    );
};

export default Contact;
