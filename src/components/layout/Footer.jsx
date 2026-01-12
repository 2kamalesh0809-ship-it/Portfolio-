import React from 'react';

const Footer = () => {
    return (
        <footer className="py-8 bg-white dark:bg-neutral-950 border-t border-gray-200 dark:border-neutral-800">
            <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
                <p>&copy; {new Date().getFullYear()} Kamalesh Kumar M S. All rights reserved.</p>

            </div>
        </footer>
    );
};

export default Footer;
