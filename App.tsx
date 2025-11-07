
import React, { useState } from 'react';
import BrandGenerator from './components/BrandGenerator';
import ChatBot from './components/ChatBot';
import ImageGenerator from './components/ImageGenerator';
import Header from './components/Header';
import type { ActiveView } from './types';

const App: React.FC = () => {
    const [activeView, setActiveView] = useState<ActiveView>('brand');

    const renderContent = () => {
        switch (activeView) {
            case 'brand':
                return <BrandGenerator />;
            case 'chat':
                return <ChatBot />;
            case 'image':
                return <ImageGenerator />;
            default:
                return <BrandGenerator />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100">
            <Header activeView={activeView} setActiveView={setActiveView} />
            <main className="p-4 sm:p-6 md:p-8">
                {renderContent()}
            </main>
             <footer className="text-center p-4 text-xs text-gray-500">
                <p>Powered by Google Gemini. All assets are AI-generated and for illustrative purposes only.</p>
            </footer>
        </div>
    );
};

export default App;
