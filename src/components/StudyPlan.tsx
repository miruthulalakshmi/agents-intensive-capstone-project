import { useState, useEffect } from 'react';
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import { ArrowLeft, Calendar, Clock, CheckCircle2, Circle } from "lucide-react";
import { LearningProfile, StudySession } from '../App';

type StudyPlanProps = {
  profile: LearningProfile;
  sessions: StudySession[];
  onUpdateSessions: (sessions: StudySession[]) => void;
  onNavigate: (view: 'dashboard') => void;
};

export function StudyPlan({ profile, sessions, onUpdateSessions, onNavigate }: StudyPlanProps) {
  const [localSessions, setLocalSessions] = useState<StudySession[]>(sessions);

  useEffect(() => {
    // Generate initial sessions if none exist
    if (sessions.length === 0) {
      const generatedSessions = generateStudyPlan(profile);
      setLocalSessions(generatedSessions);
      onUpdateSessions(generatedSessions);
    }
  }, []);

  const generateStudyPlan = (profile: LearningProfile): StudySession[] => {
    const topics: Record<string, string[]> = {
      'Mathematics': ['Algebra Basics', 'Geometry Fundamentals', 'Word Problems', 'Practice Tests'],
      'Science': ['Scientific Method', 'Lab Safety', 'Key Concepts Review', 'Experiments'],
      'English': ['Reading Comprehension', 'Essay Writing', 'Grammar Review', 'Literature Analysis'],
      'History': ['Timeline Review', 'Key Events', 'Historical Figures', 'Essay Practice'],
      'Geography': ['Map Reading', 'Physical Geography', 'Human Geography', 'Case Studies'],
      'Computer Science': ['Programming Basics', 'Algorithms', 'Data Structures', 'Projects'],
      'Languages': ['Vocabulary', 'Grammar', 'Conversation Practice', 'Writing Exercises'],
    };

    const sessions: StudySession[] = [];
    const startDate = new Date();

    profile.subjects.forEach((subject, subjectIndex) => {
      const subjectTopics = topics[subject] || ['Topic 1', 'Topic 2', 'Topic 3', 'Topic 4'];
      
      subjectTopics.forEach((topic, topicIndex) => {
        const sessionDate = new Date(startDate);
        sessionDate.setDate(startDate.getDate() + (subjectIndex * 4) + topicIndex);
        
        sessions.push({
          id: `session-${subjectIndex}-${topicIndex}`,
          subject,
          topic,
          date: sessionDate.toISOString(),
          duration: 30,
          completed: false,
        });
      });
    });

    return sessions.slice(0, 12); // Limit to 12 sessions
  };

  const toggleSessionComplete = (sessionId: string) => {
    const updatedSessions = localSessions.map(session =>
      session.id === sessionId
        ? { ...session, completed: !session.completed }
        : session
    );
    setLocalSessions(updatedSessions);
    onUpdateSessions(updatedSessions);
  };

  const groupedByDate = localSessions.reduce((acc, session) => {
    const date = new Date(session.date).toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
    if (!acc[date]) acc[date] = [];
    acc[date].push(session);
    return acc;
  }, {} as Record<string, StudySession[]>);

  const completedCount = localSessions.filter(s => s.completed).length;
  const totalCount = localSessions.length;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex-1">
            <h1 className="text-4xl mb-2">Your Study Plan</h1>
            <p className="text-gray-600">Adaptive schedule based on your learning profile</p>
          </div>
        </div>

        {/* Progress Overview */}
        <Card className="p-6 mb-8 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl">Overall Progress</h2>
            <Badge className="text-lg px-4 py-2">
              {completedCount} / {totalCount}
            </Badge>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
            />
          </div>
          <p className="text-gray-600 mt-2">
            {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}% Complete
          </p>
        </Card>

        {/* Study Sessions by Date */}
        <div className="space-y-6">
          {Object.entries(groupedByDate).map(([date, dateSessions]) => (
            <div key={date}>
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-5 h-5 text-gray-600" />
                <h3 className="text-xl">{date}</h3>
              </div>
              <div className="space-y-3">
                {dateSessions.map((session) => (
                  <Card
                    key={session.id}
                    className={`p-4 transition-all ${
                      session.completed
                        ? 'bg-green-50 border-green-200'
                        : 'bg-white hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => toggleSessionComplete(session.id)}
                        className="flex-shrink-0"
                      >
                        {session.completed ? (
                          <CheckCircle2 className="w-6 h-6 text-green-600" />
                        ) : (
                          <Circle className="w-6 h-6 text-gray-400 hover:text-gray-600" />
                        )}
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className={session.completed ? 'line-through text-gray-500' : ''}>
                            {session.subject}
                          </p>
                          <span className="text-gray-400">•</span>
                          <p className={`text-gray-600 ${session.completed ? 'line-through' : ''}`}>
                            {session.topic}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span>{session.duration} minutes</span>
                        </div>
                      </div>
                      {session.completed && (
                        <Badge className="bg-green-600">Completed</Badge>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tips Card */}
        <Card className="mt-8 p-6 bg-blue-50 border-blue-200">
          <h3 className="text-xl mb-3">💡 Study Tips for {profile.learningStyle} learners</h3>
          <ul className="space-y-2 text-gray-700">
            {profile.learningStyle === 'visual' && (
              <>
                <li>• Use diagrams and mind maps to organize information</li>
                <li>• Watch educational videos to reinforce concepts</li>
                <li>• Color-code your notes for better retention</li>
              </>
            )}
            {profile.learningStyle === 'auditory' && (
              <>
                <li>• Read your notes out loud while studying</li>
                <li>• Discuss concepts with classmates or family</li>
                <li>• Use mnemonic devices and rhymes to remember</li>
              </>
            )}
            {profile.learningStyle === 'reading' && (
              <>
                <li>• Take detailed notes during study sessions</li>
                <li>• Rewrite important concepts in your own words</li>
                <li>• Create summary sheets for each topic</li>
              </>
            )}
            {profile.learningStyle === 'kinesthetic' && (
              <>
                <li>• Practice problems and exercises regularly</li>
                <li>• Use physical objects to understand abstract concepts</li>
                <li>• Take short breaks to move around while studying</li>
              </>
            )}
          </ul>
        </Card>
      </div>
    </div>
  );
}
