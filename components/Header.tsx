import React from 'react';
import type { ActiveView } from '../types';
import BrandIcon from './icons/BrandIcon';
import ChatIcon from './icons/ChatIcon';
import ImageIcon from './icons/ImageIcon';

interface HeaderProps {
    activeView: ActiveView;
    setActiveView: (view: ActiveView) => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView }) => {
    // FIX: Replaced `JSX.Element` with `React.ReactElement` to resolve the 'Cannot find namespace JSX' TypeScript error.
    const navItems: { id: ActiveView; label: string; icon: React.ReactElement }[] = [
        { id: 'brand', label: 'Brand Generator', icon: <BrandIcon /> },
        { id: 'image', label: 'Image Generator', icon: <ImageIcon /> },
        { id: 'chat', label: 'Chat Bot', icon: <ChatIcon /> },
    ];

    const NavButton: React.FC<{ item: typeof navItems[0] }> = ({ item }) => (
        <button
            onClick={() => setActiveView(item.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeView === item.id
                    ? 'bg-indigo-500 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
        >
            {item.icon}
            <span className="hidden sm:inline">{item.label}</span>
        </button>
    );

    return (
        <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-700">
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <h1 className="text-xl font-bold text-white">
                           BrandGenius <span className="text-indigo-400">AI</span>
                        </h1>
                    </div>
                    <div className="flex items-center gap-2">
                        {navItems.map(item => <NavButton key={item.id} item={item} />)}
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;