import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress as ProgressBar } from "./ui/progress";
import { ArrowLeft, TrendingUp, Target, Award, BookOpen, Clock } from "lucide-react";
import { LearningProfile, StudySession } from '../App';

type ProgressProps = {
  profile: LearningProfile;
  sessions: StudySession[];
  onNavigate: (view: 'dashboard') => void;
};

export function Progress({ profile, sessions, onNavigate }: ProgressProps) {
  // Calculate statistics
  const completedSessions = sessions.filter(s => s.completed);
  const totalSessions = sessions.length;
  const completionRate = totalSessions > 0 ? Math.round((completedSessions.length / totalSessions) * 100) : 0;
  
  const totalStudyTime = completedSessions.reduce((sum, s) => sum + s.duration, 0);
  const averageSessionTime = completedSessions.length > 0 
    ? Math.round(totalStudyTime / completedSessions.length) 
    : 0;

  // Progress by subject
  const subjectProgress = profile.subjects.map(subject => {
    const subjectSessions = sessions.filter(s => s.subject === subject);
    const completedSubjectSessions = subjectSessions.filter(s => s.completed);
    const progress = subjectSessions.length > 0 
      ? Math.round((completedSubjectSessions.length / subjectSessions.length) * 100)
      : 0;
    
    return {
      subject,
      total: subjectSessions.length,
      completed: completedSubjectSessions.length,
      progress,
    };
  });

  // Achievements
  const achievements = [
    {
      id: 1,
      title: 'First Steps',
      description: 'Completed your first study session',
      icon: '🎯',
      earned: completedSessions.length >= 1,
    },
    {
      id: 2,
      title: 'Dedicated Learner',
      description: 'Completed 5 study sessions',
      icon: '📚',
      earned: completedSessions.length >= 5,
    },
    {
      id: 3,
      title: 'Study Streak',
      description: 'Complete sessions 3 days in a row',
      icon: '🔥',
      earned: false, // Would need date tracking for real implementation
    },
    {
      id: 4,
      title: 'Subject Master',
      description: 'Complete all sessions in one subject',
      icon: '🏆',
      earned: subjectProgress.some(s => s.progress === 100),
    },
    {
      id: 5,
      title: 'Time Champion',
      description: 'Accumulated 5 hours of study time',
      icon: '⏰',
      earned: totalStudyTime >= 300,
    },
    {
      id: 6,
      title: 'Perfect Progress',
      description: 'Complete all study sessions',
      icon: '⭐',
      earned: completionRate === 100 && totalSessions > 0,
    },
  ];

  const earnedAchievements = achievements.filter(a => a.earned);

  // Strengths and areas for improvement
  const strengths = subjectProgress
    .filter(s => s.progress >= 75)
    .map(s => s.subject);
  
  const areasForImprovement = subjectProgress
    .filter(s => s.progress < 50 && s.total > 0)
    .map(s => s.subject);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex-1">
            <h1 className="text-4xl mb-2">Your Progress</h1>
            <p className="text-gray-600">Track your learning journey and achievements</p>
          </div>
        </div>

        {/* Overall Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <BookOpen className="w-8 h-8 opacity-80" />
            </div>
            <p className="text-3xl mb-1">{completedSessions.length}</p>
            <p className="opacity-90">Sessions Completed</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 opacity-80" />
            </div>
            <p className="text-3xl mb-1">{completionRate}%</p>
            <p className="opacity-90">Overall Progress</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-8 h-8 opacity-80" />
            </div>
            <p className="text-3xl mb-1">{Math.round(totalStudyTime / 60)}h {totalStudyTime % 60}m</p>
            <p className="opacity-90">Total Study Time</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <Award className="w-8 h-8 opacity-80" />
            </div>
            <p className="text-3xl mb-1">{earnedAchievements.length}</p>
            <p className="opacity-90">Achievements</p>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Subject Progress */}
            <Card className="p-6 bg-white/80 backdrop-blur">
              <h2 className="text-2xl mb-6">Progress by Subject</h2>
              <div className="space-y-6">
                {subjectProgress.map((subject) => (
                  <div key={subject.subject}>
                    <div className="flex justify-between items-center mb-2">
                      <span>{subject.subject}</span>
                      <span className="text-gray-600">
                        {subject.completed} / {subject.total} sessions
                      </span>
                    </div>
                    <ProgressBar value={subject.progress} className="h-3" />
                    <p className="text-gray-600 mt-1">{subject.progress}%</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Strengths & Improvements */}
            <Card className="p-6 bg-white/80 backdrop-blur">
              <h2 className="text-2xl mb-6">Insights</h2>
              
              {strengths.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Target className="w-5 h-5 text-green-600" />
                    <h3 className="text-xl">Your Strengths</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {strengths.map(subject => (
                      <Badge key={subject} className="bg-green-100 text-green-700 border-green-200">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-gray-600 mt-2">Great progress! Keep up the excellent work.</p>
                </div>
              )}

              {areasForImprovement.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-5 h-5 text-orange-600" />
                    <h3 className="text-xl">Focus Areas</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {areasForImprovement.map(subject => (
                      <Badge key={subject} className="bg-orange-100 text-orange-700 border-orange-200">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-gray-600 mt-2">
                    Consider spending more time on these subjects.
                  </p>
                </div>
              )}

              {strengths.length === 0 && areasForImprovement.length === 0 && (
                <p className="text-gray-600">
                  Complete more sessions to see personalized insights!
                </p>
              )}
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Achievements */}
            <Card className="p-6 bg-white/80 backdrop-blur">
              <h2 className="text-2xl mb-6">Achievements</h2>
              <div className="grid grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      achievement.earned
                        ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-300'
                        : 'bg-gray-50 border-gray-200 opacity-50'
                    }`}
                  >
                    <div className="text-3xl mb-2">{achievement.icon}</div>
                    <p className="mb-1">{achievement.title}</p>
                    <p className="text-gray-600">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Personalized Recommendations */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
              <h2 className="text-2xl mb-4">Recommendations for You</h2>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-white">
                    1
                  </div>
                  <div>
                    <p>
                      {completionRate < 50
                        ? "Try to maintain a consistent study schedule - even 15 minutes daily makes a difference!"
                        : "Your consistency is impressive! Consider increasing session difficulty."}
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 text-white">
                    2
                  </div>
                  <div>
                    <p>
                      As a {profile.learningStyle} learner, remember to use {
                        profile.learningStyle === 'visual' ? 'diagrams and visual aids' :
                        profile.learningStyle === 'auditory' ? 'discussion and verbal explanations' :
                        profile.learningStyle === 'reading' ? 'detailed notes and summaries' :
                        'hands-on practice and real examples'
                      } in your studies.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 text-white">
                    3
                  </div>
                  <div>
                    <p>
                      {profile.weakAreas.length > 0
                        ? `Focus on improving: ${profile.weakAreas[0]}. Small improvements here will have a big impact!`
                        : "Keep challenging yourself with new topics to expand your knowledge!"}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
