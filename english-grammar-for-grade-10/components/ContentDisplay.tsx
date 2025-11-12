
import React from 'react';
import { GrammarTopic, ContentSection } from '../types';

interface ContentDisplayProps {
    topic: GrammarTopic;
}

const renderSection = (section: ContentSection, index: number) => {
    switch (section.type) {
        case 'heading':
            return <h3 key={index} className="text-2xl font-bold text-gray-700 mt-8 mb-4 border-b-2 border-blue-200 pb-2">{section.text}</h3>;
        case 'paragraph':
            return <p key={index} className="text-gray-600 leading-relaxed mb-4">{section.text}</p>;
        case 'list':
            return (
                <ul key={index} className="list-disc list-inside space-y-2 mb-4 pl-4">
                    {section.items.map((item, i) => (
                        <li key={i} className="text-gray-600">{item}</li>
                    ))}
                </ul>
            );
        case 'table':
            return (
                <div key={index} className="overflow-x-auto my-6">
                    <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg">
                        <thead className="bg-gray-200">
                            <tr>
                                {section.headers.map((header, i) => (
                                    <th key={i} className="py-3 px-4 text-left font-semibold text-gray-600 uppercase text-sm">{header}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {section.rows.map((row, i) => (
                                <tr key={i} className="border-t border-gray-200 hover:bg-gray-50">
                                    {row.map((cell, j) => (
                                        <td key={j} className="py-3 px-4 text-gray-700 whitespace-pre-wrap">{cell}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
        default:
            return null;
    }
};

const ContentDisplay: React.FC<ContentDisplayProps> = ({ topic }) => {
    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg animate-fade-in">
            {topic.content.map((section, index) => renderSection(section, index))}
        </div>
    );
};

export default ContentDisplay;
