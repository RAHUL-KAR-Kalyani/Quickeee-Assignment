import { CircleLetterC, Heart } from 'lucide-react';
import React from 'react'

const Footer = () => {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-sm text-gray-500 sm:flex-row">
                <p className='flex gap-1 items-center justify-center'>
                    <CircleLetterC size={15}/> <span>{new Date().getFullYear()} Quickeee. All rights reserved.</span>
                </p>

                <p className='flex gap-1.5 items-center justify-center'>
                    <span>Made with</span><Heart className='fill-red-500 text-red-500' size={18} /> <span>by Rahul</span>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
