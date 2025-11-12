
import React, { useState, useCallback } from 'react';
import { GRAMMAR_TOPICS } from './constants';
import { GrammarTopic, ViewMode } from './types';
import Sidebar from './components/Sidebar';
import ContentDisplay from './components/ContentDisplay';
import Quiz from './components/Quiz';
import { BookOpenIcon, PencilIcon, MenuIcon } from './components/icons/Icons';

const App: React.FC = () => {
    const [selectedTopic, setSelectedTopic] = useState<GrammarTopic>(GRAMMAR_TOPICS[0]);
    const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.THEORY);
    const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

    const handleSelectTopic = useCallback((topic: GrammarTopic) => {
        setSelectedTopic(topic);
        setViewMode(ViewMode.THEORY);
        setIsSidebarOpen(false);
    }, []);

    const toggleSidebar = useCallback(() => {
        setIsSidebarOpen(prev => !prev);
    }, []);

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            <Sidebar 
                topics={GRAMMAR_TOPICS} 
                selectedTopic={selectedTopic} 
                onSelectTopic={handleSelectTopic}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />
            
            <main className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white shadow-md p-4 flex justify-between items-center z-10">
                    <div className="flex items-center">
                         <button onClick={toggleSidebar} className="text-gray-600 mr-4 lg:hidden">
                            <MenuIcon />
                        </button>
                        <h1 className="text-xl md:text-2xl font-bold text-gray-800">{selectedTopic.vietnameseTitle}</h1>
                        <span className="text-gray-500 ml-3 hidden md:inline">({selectedTopic.title})</span>
                    </div>
                    <div className="flex space-x-2">
                        <button 
                            onClick={() => setViewMode(ViewMode.THEORY)}
                            className={`flex items-center px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${viewMode === ViewMode.THEORY ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                        >
                            <BookOpenIcon />
                            <span className="ml-2 hidden sm:inline">Lý Thuyết</span>
                        </button>
                        <button 
                            onClick={() => setViewMode(ViewMode.QUIZ)}
                            className={`flex items-center px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${viewMode === ViewMode.QUIZ ? 'bg-green-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                        >
                            <PencilIcon />
                            <span className="ml-2 hidden sm:inline">Bài Tập</span>
                        </button>
                    </div>
                </header>
                
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    {viewMode === ViewMode.THEORY ? (
                        <ContentDisplay topic={selectedTopic} />
                    ) : (
                        <Quiz topic={selectedTopic} />
                    )}
                </div>
            </main>
        </div>
    );
};

export default App;
