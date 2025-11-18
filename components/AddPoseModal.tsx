import React, { useState } from 'react';
import { Difficulty } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';
import { UploadIcon } from './icons/UploadIcon';
import { CloseIcon } from './icons/CloseIcon';
import type { AddPoseData } from '../App';

interface AddPoseModalProps {
  onClose: () => void;
  onSave: (poseData: AddPoseData) => void;
}

const AddPoseModal: React.FC<AddPoseModalProps> = ({ onClose, onSave }) => {
  const [name, setName] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.Beginner);
  const [description, setDescription] = useState('');
  const [imageOption, setImageOption] = useState<'ai' | 'upload'>('ai');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setError('File is too large. Max size is 2MB.');
      return;
    }
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setError('Invalid file type. Please upload a JPG or PNG.');
      return;
    }
    setError(null);

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setImagePreview(base64String);
      setImageData(base64String.split(',')[1]);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageData(null);
    const fileInput = document.getElementById('image-upload') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      setError("Pose name is required.");
      return;
    }
    if (imageOption === 'upload' && !imageData) {
      setError("Please upload an image or choose to generate one.");
      return;
    }
    setError(null);
    onSave({ name, difficulty, description, imageOption, imageData });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex justify-center items-center z-50 p-4 animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col animate-slide-up">
        <div className="p-6 flex justify-between items-center border-b border-slate-200 flex-shrink-0">
            <div>
              <h2 className="text-xl font-bold text-slate-800">Add a New Pose</h2>
              <p className="text-sm text-slate-500">Contribute to the AcroConnect library.</p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100 transition-colors"
              aria-label="Close modal"
            >
              <CloseIcon className="h-6 w-6" />
            </button>
        </div>
        <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto">
          <div className="p-8 space-y-6">
              <div>
                <label htmlFor="pose-name" className="block text-sm font-medium text-slate-700 mb-1.5">Pose Name</label>
                <input type="text" id="pose-name" value={name} onChange={e => setName(e.target.value)} className="block w-full rounded-lg border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 transition-colors duration-200" required placeholder="e.g., Floating Paschi" />
              </div>
              <div>
                <label htmlFor="difficulty" className="block text-sm font-medium text-slate-700 mb-1.5">Difficulty</label>
                <select id="difficulty" value={difficulty} onChange={e => setDifficulty(e.target.value as Difficulty)} className="block w-full rounded-lg border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 transition-colors duration-200">
                  {Object.values(Difficulty).map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
              <div>
                 <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1.5">Description & Tips (Optional)</label>
                 <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={4} className="block w-full rounded-lg border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 transition-colors duration-200" placeholder="Add your own tips for the base, flyer, and spotter..."></textarea>
                 <p className="text-xs text-slate-500 mt-1.5">You can leave this blank and generate AI tips later.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Image</label>
                <div className="grid grid-cols-2 gap-3">
                    <button type="button" onClick={() => setImageOption('ai')} className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 ${imageOption === 'ai' ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-200' : 'border-slate-300 bg-white hover:border-indigo-400'}`}>
                        <SparklesIcon className={`h-8 w-8 mb-2 transition-colors ${imageOption === 'ai' ? 'text-indigo-600' : 'text-slate-400'}`} />
                        <span className={`text-sm font-semibold transition-colors ${imageOption === 'ai' ? 'text-indigo-700' : 'text-slate-600'}`}>Generate with AI</span>
                    </button>
                    <button type="button" onClick={() => setImageOption('upload')} className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 ${imageOption === 'upload' ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-200' : 'border-slate-300 bg-white hover:border-indigo-400'}`}>
                        <UploadIcon className={`h-8 w-8 mb-2 transition-colors ${imageOption === 'upload' ? 'text-indigo-600' : 'text-slate-400'}`} />
                        <span className={`text-sm font-semibold transition-colors ${imageOption === 'upload' ? 'text-indigo-700' : 'text-slate-600'}`}>Upload Image</span>
                    </button>
                </div>
              </div>

              {imageOption === 'upload' && (
                <div className="mt-2">
                  {imagePreview ? (
                    <div className="relative group">
                      <img src={imagePreview} alt="Pose preview" className="w-full h-auto max-h-48 object-contain rounded-lg bg-slate-100 p-1 border border-slate-200" />
                      <button onClick={handleRemoveImage} className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black" aria-label="Remove image">
                        <CloseIcon className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center w-full">
                        <label htmlFor="image-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <UploadIcon className="w-8 h-8 mb-2 text-slate-500" />
                                <p className="mb-1 text-sm text-slate-500"><span className="font-semibold">Click to upload</span></p>
                                <p className="text-xs text-slate-500">PNG or JPG (MAX. 2MB)</p>
                            </div>
                            <input id="image-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg" />
                        </label>
                    </div> 
                  )}
                </div>
              )}

              {error && <p className="text-sm text-red-600 font-medium">{error}</p>}
          </div>
          <div className="bg-slate-50 px-6 py-4 flex justify-end space-x-3 border-t border-slate-200 flex-shrink-0">
            <button type="button" onClick={onClose} className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg shadow-sm hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-lg shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
              Add Pose
            </button>
          </div>
        </form>
         <style>{`
          @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
          @keyframes slide-up { from { transform: translateY(20px) scale(0.98); opacity: 0; } to { transform: translateY(0) scale(1); opacity: 1; } }
          .animate-fade-in { animation: fade-in 0.2s ease-out forwards; }
          .animate-slide-up { animation: slide-up 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        `}</style>
      </div>
    </div>
  );
};

export default AddPoseModal;
