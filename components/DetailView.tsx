
import React, { useState } from 'react';
import { Pose, Flow, Difficulty } from '../types';
import { getPoseDescription, getFlowDescription, generatePoseImage, generateFlowImage } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';
import { UserIcon } from './icons/UserIcon';
import { CloseIcon } from './icons/CloseIcon';

interface DetailViewProps {
    item: Pose | Flow;
    onClose: () => void;
    onUpdateImage: (id: string, newImageUrl: string) => void;
    onUpdateDescription: (id: string, newDescription: string) => void;
}

const difficultyColors: Record<Difficulty, string> = {
    [Difficulty.Beginner]: 'bg-green-100 text-green-800',
    [Difficulty.Intermediate]: 'bg-blue-100 text-blue-800',
    [Difficulty.Advanced]: 'bg-purple-100 text-purple-800',
    [Difficulty.Master]: 'bg-yellow-100 text-yellow-800',
};

const DetailView: React.FC<DetailViewProps> = ({ item, onClose, onUpdateImage, onUpdateDescription }) => {
    const [isDescLoading, setIsDescLoading] = useState(false);
    const [isImgLoading, setIsImgLoading] = useState(false);
    
    const isFlow = 'sequence' in item;

    const handleGetDescription = async () => {
        if (item.description) return;

        setIsDescLoading(true);
        const desc = isFlow
            ? await getFlowDescription(item.name, (item as Flow).sequence)
            : await getPoseDescription(item.name);
        onUpdateDescription(item.id, desc);
        setIsDescLoading(false);
    };

    const handleGenerateImage = async () => {
        setIsImgLoading(true);
        const newImageUrl = isFlow
            ? await generateFlowImage(item.name)
            : await generatePoseImage(item.name);
        
        if (!newImageUrl.startsWith('Error')) {
            onUpdateImage(item.id, newImageUrl);
        } else {
            console.error(newImageUrl);
        }
        setIsImgLoading(false);
    };

    return (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4 animate-fade-in" onClick={onClose}>
            <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden animate-slide-up"
                onClick={e => e.stopPropagation()}
            >
                <div className="w-full md:w-1/2 relative">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-64 md:h-full object-cover"/>
                    {isImgLoading && (
                        <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center">
                            <SparklesIcon className="h-10 w-10 text-white animate-pulse" />
                        </div>
                    )}
                </div>

                <div className="w-full md:w-1/2 p-6 flex flex-col overflow-y-auto">
                    <div className="flex-shrink-0">
                        <div className="flex justify-between items-start">
                            <h2 className="text-3xl font-bold text-slate-900">{item.name}</h2>
                            <span className={`px-3 py-1 text-sm font-semibold rounded-full ${difficultyColors[item.difficulty]}`}>
                                {item.difficulty}
                            </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-slate-500 mt-2">
                            <UserIcon className="h-4 w-4"/>
                            <span>Created by {item.createdBy}</span>
                        </div>
                        {isFlow && (
                            <p className="text-md text-slate-600 mt-3 bg-slate-100 p-2 rounded-md">
                                {(item as Flow).sequence.join(' → ')}
                            </p>
                        )}
                    </div>
                    
                    <div className="flex-grow mt-6 overflow-y-auto pr-2">
                         {isDescLoading ? (
                            <div className="flex justify-center items-center space-x-2 text-slate-500 py-8">
                                <SparklesIcon className="h-6 w-6 animate-pulse" />
                                <span className="text-lg">Generating tips...</span>
                            </div>
                        ) : item.description ? (
                            <div className="prose max-w-none text-slate-700 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: item.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />') }} />
                        ) : (
                            <div className="text-center py-8">
                                <button
                                    onClick={handleGetDescription}
                                    disabled={isDescLoading}
                                    className="w-full flex items-center justify-center space-x-2 bg-indigo-500 text-white px-4 py-3 rounded-lg hover:bg-indigo-600 transition-colors disabled:bg-indigo-300 text-lg font-semibold"
                                >
                                    <SparklesIcon className="h-6 w-6" />
                                    <span>Get AI Tips & Description</span>
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="flex-shrink-0 mt-6">
                        <button
                            onClick={handleGenerateImage}
                            disabled={isImgLoading}
                            className="w-full flex items-center justify-center space-x-2 bg-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-300 transition-colors disabled:bg-slate-200/50"
                        >
                            <SparklesIcon className="h-5 w-5" />
                            <span>Regenerate Image</span>
                        </button>
                    </div>
                </div>

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-white md:text-slate-600 bg-black/30 md:bg-white/50 rounded-full p-2 hover:bg-black/50 md:hover:bg-slate-200 transition-colors"
                    aria-label="Close detail view"
                >
                    <CloseIcon className="h-6 w-6" />
                </button>
            </div>
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slide-up {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
                .animate-slide-up { animation: slide-up 0.4s ease-out forwards; }
            `}</style>
        </div>
    );
};

export default DetailView;
