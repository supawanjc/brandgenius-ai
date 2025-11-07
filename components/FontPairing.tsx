
import React, from 'react';
import type { FontPair } from '../types';

interface FontPairingProps {
    fonts: FontPair;
}

const FontPairing: React.FC<FontPairingProps> = ({ fonts }) => {
    return (
        <div>
            <h4 className="text-xl font-semibold text-indigo-400 mb-4">Typography</h4>
            <div className="space-y-4">
                <div className="bg-gray-700/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-400">Header Font</p>
                    <h5 className="text-2xl font-bold text-white mt-1" style={{ fontFamily: `'${fonts.header.name}', sans-serif` }}>{fonts.header.name}</h5>
                    <p className="text-sm text-gray-300 mt-2">{fonts.header.description}</p>
                </div>
                 <div className="bg-gray-700/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-400">Body Font</p>
                    <p className="text-lg text-white mt-1" style={{ fontFamily: `'${fonts.body.name}', sans-serif` }}>{fonts.body.name}</p>
                     <p className="text-sm text-gray-300 mt-2">{fonts.body.description}</p>
                </div>
            </div>
        </div>
    );
};

export default FontPairing;
