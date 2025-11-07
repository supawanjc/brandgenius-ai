
import React, { useState } from 'react';
import { generateBrandBible } from '../services/geminiService';
import type { BrandBible } from '../types';
import LogoDisplay from './LogoDisplay';
import ColorPalette from './ColorPalette';
import FontPairing from './FontPairing';
import LoadingSpinner from './LoadingSpinner';
import SparklesIcon from './icons/SparklesIcon';

const BrandGenerator: React.FC = () => {
    const [mission, setMission] = useState('');
    const [brandBible, setBrandBible] = useState<BrandBible | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!mission.trim()) {
            setError('Please enter a company mission.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setBrandBible(null);
        try {
            const result = await generateBrandBible(mission);
            setBrandBible(result);
        } catch (err) {
            console.error(err);
            setError('Failed to generate brand identity. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const loadingMessages = [
        "Brewing creativity...",
        "Designing stunning logos...",
        "Mixing the perfect color palette...",
        "Pairing elegant fonts...",
        "Finalizing your brand bible..."
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Brand Identity Generator</h2>
                <p className="mt-4 text-lg leading-8 text-gray-400">Describe your company's mission, and we'll craft a unique brand identity for you.</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg shadow-lg max-w-3xl mx-auto">
                <div className="space-y-4">
                    <textarea
                        value={mission}
                        onChange={(e) => setMission(e.target.value)}
                        placeholder="e.g., To make sustainable energy accessible to every household in the world."
                        className="w-full h-24 p-4 bg-gray-900 border border-gray-700 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors placeholder-gray-500"
                        rows={3}
                    />
                    <button
                        onClick={handleGenerate}
                        disabled={isLoading}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-3 px-6 rounded-md hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
                    >
                        {isLoading ? (
                            <>
                                <LoadingSpinner />
                                <span>Generating...</span>
                            </>
                        ) : (
                           <>
                                <SparklesIcon />
                                <span>Generate Brand Bible</span>
                           </>
                        )}
                    </button>
                    {error && <p className="text-red-400 text-center">{error}</p>}
                </div>
            </div>

            {isLoading && (
                 <div className="text-center space-y-4 p-8">
                    <div className="flex justify-center">
                       <LoadingSpinner size="lg"/>
                    </div>
                    <p className="text-lg text-indigo-300 animate-pulse">{loadingMessages[Math.floor(Math.random() * loadingMessages.length)]}</p>
                </div>
            )}

            {brandBible && (
                <div className="bg-gray-800 rounded-lg shadow-2xl p-6 md:p-10 animate-fade-in">
                    <h3 className="text-2xl font-bold text-center mb-8 border-b border-gray-700 pb-4">Your Brand Bible</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="space-y-8">
                             <h4 className="text-xl font-semibold text-indigo-400">Logos & Marks</h4>
                             <LogoDisplay title="Primary Logo" imageUrl={brandBible.primaryLogo} />
                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <LogoDisplay title="Secondary Mark 1" imageUrl={brandBible.secondaryMark1} />
                                <LogoDisplay title="Secondary Mark 2" imageUrl={brandBible.secondaryMark2} />
                             </div>
                        </div>
                         <div className="space-y-8">
                            <ColorPalette colors={brandBible.colors} />
                            <FontPairing fonts={brandBible.fonts} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BrandGenerator;
