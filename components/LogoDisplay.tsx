
import React from 'react';

interface LogoDisplayProps {
    title: string;
    imageUrl: string;
}

const LogoDisplay: React.FC<LogoDisplayProps> = ({ title, imageUrl }) => {
    return (
        <div className="text-center">
            <h5 className="text-md font-semibold text-gray-300 mb-2">{title}</h5>
            <div className="bg-gray-700 p-4 rounded-lg flex items-center justify-center aspect-square shadow-inner">
                {imageUrl ? (
                    <img src={imageUrl} alt={title} className="max-w-full max-h-full object-contain" />
                ) : (
                    <div className="w-full h-full bg-gray-600 animate-pulse rounded"></div>
                )}
            </div>
        </div>
    );
};

export default LogoDisplay;
