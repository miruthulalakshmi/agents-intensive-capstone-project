import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { BookOpen, Calendar, MessageSquare, TrendingUp, LogOut } from "lucide-react";
import { LearningProfile, StudySession } from '../App';

type DashboardProps = {
  profile: LearningProfile;
  sessions: StudySession[];
  onNavigate: (view: 'dashboard' | 'study-plan' | 'tutor' | 'progress') => void;
  onReset: () => void;
};

export function Dashboard({ profile, sessions, onNavigate, onReset }: DashboardProps) {
  const completedSessions = sessions.filter(s => s.completed).length;
  const totalSessions = sessions.length;
  const completionRate = totalSessions > 0 ? Math.round((completedSessions / totalSessions) * 100) : 0;

  const recentSessions = sessions.slice(-3).reverse();

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl mb-2">Welcome back, {profile.name}! 👋</h1>
            <p className="text-gray-600">Ready to continue your learning journey?</p>
          </div>
          <Button variant="ghost" onClick={onReset}>
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="opacity-90 mb-1">Study Sessions</p>
                <p className="text-3xl">{totalSessions}</p>
              </div>
              <Calendar className="w-10 h-10 opacity-80" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="opacity-90 mb-1">Completion Rate</p>
                <p className="text-3xl">{completionRate}%</p>
              </div>
              <TrendingUp className="w-10 h-10 opacity-80" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="opacity-90 mb-1">Subjects</p>
                <p className="text-3xl">{profile.subjects.length}</p>
              </div>
              <BookOpen className="w-10 h-10 opacity-80" />
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Card 
              className="p-6 cursor-pointer hover:shadow-lg transition-shadow bg-white/80 backdrop-blur"
              onClick={() => onNavigate('study-plan')}
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl">Study Plan</h3>
              </div>
              <p className="text-gray-600">View and manage your personalized study schedule</p>
            </Card>

            <Card 
              className="p-6 cursor-pointer hover:shadow-lg transition-shadow bg-white/80 backdrop-blur"
              onClick={() => onNavigate('tutor')}
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl">AI Tutor</h3>
              </div>
              <p className="text-gray-600">Ask questions and get simple explanations</p>
            </Card>

            <Card 
              className="p-6 cursor-pointer hover:shadow-lg transition-shadow bg-white/80 backdrop-blur"
              onClick={() => onNavigate('progress')}
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl">Progress</h3>
              </div>
              <p className="text-gray-600">See your achievements and improvement areas</p>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-2xl mb-4">Recent Activity</h2>
          {recentSessions.length > 0 ? (
            <div className="space-y-3">
              {recentSessions.map((session) => (
                <Card key={session.id} className="p-4 bg-white/80 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${session.completed ? 'bg-green-500' : 'bg-yellow-500'}`} />
                      <div>
                        <p>{session.subject} - {session.topic}</p>
                        <p className="text-gray-500">{new Date(session.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="text-gray-500">{session.duration} min</div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center bg-white/80 backdrop-blur">
              <p className="text-gray-600 mb-4">No study sessions yet. Start your learning journey!</p>
              <Button 
                onClick={() => onNavigate('study-plan')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                View Study Plan
              </Button>
            </Card>
          )}
        </div>

        {/* Profile Summary */}
        <Card className="mt-8 p-6 bg-white/80 backdrop-blur">
          <h2 className="text-2xl mb-4">Your Learning Profile</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-600 mb-2">Grade</p>
              <p>{profile.grade}</p>
            </div>
            <div>
              <p className="text-gray-600 mb-2">Learning Style</p>
              <p className="capitalize">{profile.learningStyle}</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-gray-600 mb-2">Subjects</p>
              <div className="flex flex-wrap gap-2">
                {profile.subjects.map((subject) => (
                  <span 
                    key={subject}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <p className="text-gray-600 mb-2">Your Goals</p>
              <p>{profile.goals}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
