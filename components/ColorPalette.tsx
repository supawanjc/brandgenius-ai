
import React from 'react';
import type { Color } from '../types';

interface ColorPaletteProps {
    colors: Color[];
}

const ColorPalette: React.FC<ColorPaletteProps> = ({ colors }) => {
    return (
        <div>
            <h4 className="text-xl font-semibold text-indigo-400 mb-4">Color Palette</h4>
            <div className="space-y-3">
                {colors.map((color, index) => (
                    <div key={index} className="flex items-center gap-4 bg-gray-700/50 p-3 rounded-lg">
                        <div 
                            className="w-12 h-12 rounded-md border-2 border-gray-600"
                            style={{ backgroundColor: color.hex }}
                        ></div>
                        <div className="flex-1">
                            <p className="font-semibold text-white">{color.name}</p>
                            <p className="text-sm text-gray-400 uppercase">{color.hex}</p>
                            <p className="text-sm text-gray-300 mt-1">{color.usage}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ColorPalette;
