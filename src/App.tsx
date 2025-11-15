import { useState, useEffect } from 'react';
import { Welcome } from './components/Welcome';
import { Assessment } from './components/Assessment';
import { Dashboard } from './components/Dashboard';
import { StudyPlan } from './components/StudyPlan';
import { Tutor } from './components/Tutor';
import { Progress } from './components/Progress';

export type LearningProfile = {
  name: string;
  grade: string;
  subjects: string[];
  learningStyle: string;
  goals: string;
  weakAreas: string[];
};

export type StudySession = {
  id: string;
  subject: string;
  topic: string;
  date: string;
  duration: number;
  completed: boolean;
};

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};

export default function App() {
  const [currentView, setCurrentView] = useState<'welcome' | 'assessment' | 'dashboard' | 'study-plan' | 'tutor' | 'progress'>('welcome');
  const [profile, setProfile] = useState<LearningProfile | null>(null);
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    // Load data from localStorage
    const savedProfile = localStorage.getItem('eduguide-profile');
    const savedSessions = localStorage.getItem('eduguide-sessions');
    const savedMessages = localStorage.getItem('eduguide-messages');
    
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
      setCurrentView('dashboard');
    }
    if (savedSessions) {
      setSessions(JSON.parse(savedSessions));
    }
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    }
  }, []);

  const handleProfileComplete = (newProfile: LearningProfile) => {
    setProfile(newProfile);
    localStorage.setItem('eduguide-profile', JSON.stringify(newProfile));
    setCurrentView('dashboard');
  };

  const handleStartAssessment = () => {
    setCurrentView('assessment');
  };

  const handleUpdateSessions = (newSessions: StudySession[]) => {
    setSessions(newSessions);
    localStorage.setItem('eduguide-sessions', JSON.stringify(newSessions));
  };

  const handleAddMessage = (message: Message) => {
    const updatedMessages = [...messages, message];
    setMessages(updatedMessages);
    localStorage.setItem('eduguide-messages', JSON.stringify(updatedMessages));
  };

  const handleResetProfile = () => {
    localStorage.clear();
    setProfile(null);
    setSessions([]);
    setMessages([]);
    setCurrentView('welcome');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {currentView === 'welcome' && (
        <Welcome onStart={handleStartAssessment} />
      )}
      {currentView === 'assessment' && (
        <Assessment onComplete={handleProfileComplete} />
      )}
      {currentView === 'dashboard' && profile && (
        <Dashboard 
          profile={profile} 
          sessions={sessions}
          onNavigate={setCurrentView}
          onReset={handleResetProfile}
        />
      )}
      {currentView === 'study-plan' && profile && (
        <StudyPlan 
          profile={profile}
          sessions={sessions}
          onUpdateSessions={handleUpdateSessions}
          onNavigate={setCurrentView}
        />
      )}
      {currentView === 'tutor' && profile && (
        <Tutor 
          profile={profile}
          messages={messages}
          onAddMessage={handleAddMessage}
          onNavigate={setCurrentView}
        />
      )}
      {currentView === 'progress' && profile && (
        <Progress 
          profile={profile}
          sessions={sessions}
          onNavigate={setCurrentView}
        />
      )}
    </div>
  );
}
