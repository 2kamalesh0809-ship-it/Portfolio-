import React from 'react';
import { GraduationCap } from 'lucide-react';

const Education = () => {
    return (
        <section id="education" className="py-20 bg-gray-50 dark:bg-neutral-900/50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12">Education</h2>
                <div className="max-w-3xl mx-auto space-y-6">

                    {/* College */}
                    <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-neutral-700 flex flex-col md:flex-row gap-4 items-start md:items-center hover:shadow-md transition-shadow">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
                            <GraduationCap size={24} />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-xl font-bold">B.Tech Information Technology</h3>
                            <div className="text-gray-600 dark:text-gray-400 font-medium">Sri Krishna College of Engineering and Technology</div>
                        </div>
                        <div className="text-right w-full md:w-auto">
                            <div className="text-sm font-semibold text-blue-600">2021 - 2025</div>
                            <div className="text-sm text-gray-500 font-medium">CGPA: 7.0</div>
                        </div>
                    </div>

                    {/* 12th Grade */}
                    <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-neutral-700 flex flex-col md:flex-row gap-4 items-start md:items-center hover:shadow-md transition-shadow">
                        <div className="p-3 bg-gray-100 dark:bg-neutral-700 text-gray-600 dark:text-gray-400 rounded-lg">
                            <GraduationCap size={24} />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-bold">Higher Secondary (12th)</h3>
                            <div className="text-gray-600 dark:text-gray-400">Mahatma Montessori Matriculation and Higher Secondary School</div>
                        </div>
                        <div className="text-right w-full md:w-auto">
                            <div className="text-sm font-semibold text-gray-600 dark:text-gray-400">Completed: 2021</div>
                            <div className="text-sm text-gray-500">Percentage: 89%</div>
                        </div>
                    </div>

                    {/* 10th Grade */}
                    <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-neutral-700 flex flex-col md:flex-row gap-4 items-start md:items-center hover:shadow-md transition-shadow">
                        <div className="p-3 bg-gray-100 dark:bg-neutral-700 text-gray-600 dark:text-gray-400 rounded-lg">
                            <GraduationCap size={24} />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-bold">Secondary School (10th)</h3>
                            <div className="text-gray-600 dark:text-gray-400">Mahatma Montessori Matriculation and Higher Secondary School</div>
                        </div>
                        <div className="text-right w-full md:w-auto">
                            <div className="text-sm font-semibold text-gray-600 dark:text-gray-400">Completed: 2019</div>
                            <div className="text-sm text-gray-500">Percentage: 83%</div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Education;
