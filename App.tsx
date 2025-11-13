
import React, { useState } from 'react';
import Chatbot from './components/Chatbot';
import PlantIdentifier from './components/PlantIdentifier';
import { VoiceChatIcon, DocumentScannerIcon } from './components/common/Icons';

type ActiveTab = 'chat' | 'plant';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('plant');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'chat':
        return <Chatbot />;
      case 'plant':
        return <PlantIdentifier />;
      default:
        return null;
    }
  };

  const TabButton = ({ tab, label, icon }: { tab: ActiveTab, label: string, icon: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 dark:focus:ring-offset-gray-800 rounded-t-lg
        ${activeTab === tab 
          ? 'bg-white dark:bg-gray-800 text-green-600 dark:text-green-400 border-b-2 border-green-500' 
          : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
        }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <div className="container mx-auto max-w-4xl p-4">
        <header className="text-center my-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-white">
            Gemini <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-500">Garden & Chat</span>
          </h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
            Your AI-powered assistant for plants and conversations.
          </p>
        </header>

        <main className="bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            <TabButton tab="plant" label="Plant Identifier" icon={<DocumentScannerIcon />} />
            <TabButton tab="chat" label="AI Chatbot" icon={<VoiceChatIcon />} />
          </div>
          <div className="p-4 md:p-8">
            {renderTabContent()}
          </div>
        </main>
        <footer className="text-center py-6 text-sm text-gray-500 dark:text-gray-400">
            Powered by Gemini API
        </footer>
      </div>
    </div>
  );
};

export default App;
