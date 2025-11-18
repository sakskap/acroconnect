import React, { useState, useEffect, useCallback } from 'react';
import { Pose, Flow, Session, Difficulty } from './types';
import { db } from './services/firebase';
import { collection, getDocs, addDoc, doc, updateDoc, query, orderBy } from 'firebase/firestore';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import PoseList from './components/PoseList';
import FlowList from './components/FlowList';
import LogSessionModal from './components/LogSessionModal';
import AddPoseModal from './components/AddPoseModal';
import AddFlowModal from './components/AddFlowModal';
import DetailView from './components/DetailView';
import { PlusIcon } from './components/icons/PlusIcon';
import { generatePoseImage, generateFlowImage } from './services/geminiService';

type View = 'dashboard' | 'poses' | 'flows';

// In a real app, this would come from an authentication context
const currentUser = 'Alex Taylor';

export interface AddPoseData {
  name: string;
  difficulty: Difficulty;
  description: string;
  imageOption: 'ai' | 'upload';
  imageData: string | null; // base64 string without data URI
}

export interface AddFlowData {
  name: string;
  difficulty: Difficulty;
  sequence: string[];
  description: string;
  imageOption: 'ai' | 'upload';
  imageData: string | null; // base64 string without data URI
}

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [sessions, setSessions] = useState<Session[]>([]);
  const [poses, setPoses] = useState<Pose[]>([]);
  const [flows, setFlows] = useState<Flow[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isLogSessionModalOpen, setIsLogSessionModalOpen] = useState(false);
  const [isAddPoseModalOpen, setIsAddPoseModalOpen] = useState(false);
  const [isAddFlowModalOpen, setIsAddFlowModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Pose | Flow | null>(null);
  
  // Fetch initial data on component mount from Firestore
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const posesQuery = query(collection(db, "poses"));
        const flowsQuery = query(collection(db, "flows"));
        const sessionsQuery = query(collection(db, "sessions"), orderBy("date", "desc"));

        const [posesSnapshot, flowsSnapshot, sessionsSnapshot] = await Promise.all([
          getDocs(posesQuery),
          getDocs(flowsQuery),
          getDocs(sessionsQuery)
        ]);

        const posesData = posesSnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })) as Pose[];
        const flowsData = flowsSnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })) as Flow[];
        const sessionsData = sessionsSnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })) as Session[];

        setPoses(posesData);
        setFlows(flowsData);
        setSessions(sessionsData);

      } catch (err: any) {
        console.error("Firestore fetch failed:", err);
        setError("Could not connect to the database. Please check your Firebase setup and security rules.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);


  const addSession = useCallback(async (newSession: Omit<Session, 'id'>) => {
    try {
      const docRef = await addDoc(collection(db, "sessions"), newSession);
      const savedSession = { ...newSession, id: docRef.id };

      setSessions(prevSessions => [savedSession, ...prevSessions]);
      setIsLogSessionModalOpen(false);
      setCurrentView('dashboard');
    } catch(err: any) {
      console.error("Failed to save session:", err);
      setError("Could not save your session. Please try again.");
    }
  }, []);

  const addPose = useCallback(async (poseData: AddPoseData) => {
    setIsAddPoseModalOpen(false);
    
    // Create the initial object for Firestore (without id)
    const newPoseData = {
      name: poseData.name,
      difficulty: poseData.difficulty,
      createdBy: currentUser,
      imageUrl: poseData.imageData ? `data:image/jpeg;base64,${poseData.imageData}` : 'https://picsum.photos/seed/newpose/400/300',
      description: poseData.description || '',
    };

    try {
      // Save to Firestore and get the generated document
      const docRef = await addDoc(collection(db, "poses"), newPoseData);
      const savedPose = { ...newPoseData, id: docRef.id };
      
      // Optimistically add to UI
      setPoses(prev => [...prev, savedPose]);

      // If AI image generation is selected, generate and update the document
      if (poseData.imageOption === 'ai') {
        const generatedUrl = await generatePoseImage(savedPose.name);
        if (!generatedUrl.startsWith('Error')) {
          const poseDocRef = doc(db, "poses", savedPose.id);
          await updateDoc(poseDocRef, { imageUrl: generatedUrl });
          // Update UI with the new image
          setPoses(prev => prev.map(p => p.id === savedPose.id ? { ...p, imageUrl: generatedUrl } : p));
        }
      }
    } catch (err) {
      console.error("Failed to save pose:", err);
      setError("Could not save the pose. Please try again.");
    }
  }, []);

  const addFlow = useCallback(async (flowData: AddFlowData) => {
    setIsAddFlowModalOpen(false);

    const newFlowData = {
      name: flowData.name,
      difficulty: flowData.difficulty,
      sequence: flowData.sequence,
      createdBy: currentUser,
      imageUrl: flowData.imageData ? `data:image/jpeg;base64,${flowData.imageData}` : 'https://picsum.photos/seed/newflow/400/300',
      description: flowData.description || '',
    };

    try {
      const docRef = await addDoc(collection(db, "flows"), newFlowData);
      const savedFlow = { ...newFlowData, id: docRef.id };
      
      setFlows(prev => [...prev, savedFlow]);
      
      if (flowData.imageOption === 'ai') {
        const generatedUrl = await generateFlowImage(savedFlow.name);
        if (!generatedUrl.startsWith('Error')) {
          const flowDocRef = doc(db, "flows", savedFlow.id);
          await updateDoc(flowDocRef, { imageUrl: generatedUrl });
          setFlows(prev => prev.map(f => f.id === savedFlow.id ? { ...f, imageUrl: generatedUrl } : f));
        }
      }
    } catch (err) {
      console.error("Failed to save flow:", err);
      setError("Could not save the flow. Please try again.");
    }
  }, []);
  
  const handleUpdateImage = useCallback(async (id: string, newImageUrl: string) => {
    const isFlow = flows.some(f => f.id === id);
    const collectionName = isFlow ? "flows" : "poses";
    const updateState = isFlow ? setFlows : setPoses;

    // Optimistic UI update
    updateState(items => items.map(item => item.id === id ? { ...item, imageUrl: newImageUrl } : item) as any);
    setSelectedItem(prev => prev ? { ...prev, imageUrl: newImageUrl } : null);

    try {
      const docRef = doc(db, collectionName, id);
      await updateDoc(docRef, { imageUrl: newImageUrl });
    } catch(err) {
      console.error("Failed to update image:", err);
      setError("Failed to update image. Please refresh and try again.");
      // Note: Reverting state on error can be complex, a simple refresh is often safer.
    }
  }, [poses, flows]);
  
  const handleUpdateDescription = useCallback(async (id: string, newDescription: string) => {
    const isFlow = flows.some(f => f.id === id);
    const collectionName = isFlow ? "flows" : "poses";
    const updateState = isFlow ? setFlows : setPoses;
    
    // Optimistic update
    updateState(items => items.map(item => item.id === id ? { ...item, description: newDescription } : item) as any);
    setSelectedItem(prev => prev ? { ...prev, description: newDescription } : null);

    try {
      const docRef = doc(db, collectionName, id);
      await updateDoc(docRef, { description: newDescription });
    } catch(err) {
      console.error("Failed to update description:", err);
      setError("Failed to save description. Please refresh and try again.");
    }
  }, [poses, flows]);


  const renderContent = () => {
    if (isLoading) {
      return <div className="text-center py-20 text-xl font-medium text-slate-600">Connecting to database...</div>;
    }

    if (error) {
       return <div className="text-center py-20 text-xl font-medium text-red-600 max-w-2xl mx-auto">
         <h3 className="text-2xl font-bold mb-2">Connection Error</h3>
         <p className="text-base">{error}</p>
         <p className="text-sm mt-4 text-slate-500">Please ensure you have correctly configured your Firebase credentials in `services/firebase.ts` and updated your Firestore security rules.</p>
       </div>;
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard sessions={sessions} poses={poses} flows={flows} />;
      case 'poses':
        return <PoseList 
                  poses={poses} 
                  onSelect={setSelectedItem}
                  onAddPose={() => setIsAddPoseModalOpen(true)} 
                />;
      case 'flows':
        return <FlowList 
                  flows={flows} 
                  onSelect={setSelectedItem}
                  onAddFlow={() => setIsAddFlowModalOpen(true)}
                />;
      default:
        return <Dashboard sessions={sessions} poses={poses} flows={flows}/>;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {renderContent()}
      </main>
      <button
        onClick={() => setIsLogSessionModalOpen(true)}
        className="fixed bottom-6 right-6 bg-indigo-600 text-white rounded-full p-4 shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform duration-200 ease-in-out hover:scale-110"
        aria-label="Log new session"
      >
        <PlusIcon className="h-8 w-8" />
      </button>
      {isLogSessionModalOpen && (
        <LogSessionModal
          poses={poses}
          flows={flows}
          onClose={() => setIsLogSessionModalOpen(false)}
          onSave={addSession}
        />
      )}
      {isAddPoseModalOpen && (
        <AddPoseModal
          onClose={() => setIsAddPoseModalOpen(false)}
          onSave={addPose}
        />
      )}
      {isAddFlowModalOpen && (
        <AddFlowModal
          poses={poses}
          onClose={() => setIsAddFlowModalOpen(false)}
          onSave={addFlow}
        />
      )}
      {selectedItem && (
        <DetailView 
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onUpdateImage={handleUpdateImage}
          onUpdateDescription={handleUpdateDescription}
        />
      )}
    </div>
  );
}