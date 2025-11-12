
import React from 'react';
import { GrammarTopic } from '../types';
import { BookIcon } from './icons/Icons';

interface SidebarProps {
    topics: GrammarTopic[];
    selectedTopic: GrammarTopic;
    onSelectTopic: (topic: GrammarTopic) => void;
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ topics, selectedTopic, onSelectTopic, isOpen, onClose }) => {
    return (
        <>
            <div className={`fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose}></div>
            <aside className={`fixed lg:relative flex-shrink-0 w-64 md:w-72 bg-gray-800 text-white h-full flex flex-col z-30 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
                <div className="p-4 border-b border-gray-700">
                    <h2 className="text-2xl font-bold flex items-center">
                        <BookIcon />
                        <span className="ml-2">Ôn Thi Tiếng Anh</span>
                    </h2>
                    <p className="text-sm text-gray-400">Ngữ pháp vào 10</p>
                </div>
                <nav className="flex-1 overflow-y-auto">
                    <ul>
                        {topics.map((topic, index) => (
                            <li key={topic.id}>
                                <a
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onSelectTopic(topic);
                                    }}
                                    className={`flex items-center p-4 text-sm transition-all duration-200 ${selectedTopic.id === topic.id ? 'bg-blue-600 text-white font-semibold' : 'hover:bg-gray-700 text-gray-300'}`}
                                >
                                    <span className="text-blue-300 w-6 font-mono">{`${index + 1}.`}</span>
                                    {topic.vietnameseTitle}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
