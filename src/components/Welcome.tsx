import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { BookOpen, Brain, TrendingUp, Target } from "lucide-react";

type WelcomeProps = {
  onStart: () => void;
};

export function Welcome({ onStart }: WelcomeProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            EduGuide
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your Personalized AI Learning Counselor
          </p>
          <p className="text-gray-500 mt-2">
            A multi-agent, memory-based tutor that adapts to your learning style
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Card className="p-6 bg-white/80 backdrop-blur">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="mb-2">Smart Assessment</h3>
                <p className="text-gray-600">
                  We assess your current knowledge and learning style to create a personalized experience
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white/80 backdrop-blur">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="mb-2">Adaptive Study Plans</h3>
                <p className="text-gray-600">
                  Dynamic study schedules that evolve based on your progress and performance
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white/80 backdrop-blur">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="mb-2">Simple Explanations</h3>
                <p className="text-gray-600">
                  Complex concepts broken down into easy-to-understand language
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white/80 backdrop-blur">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="mb-2">Progress Tracking</h3>
                <p className="text-gray-600">
                  Clear summaries of your achievements and areas for improvement
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="text-center">
          <Button 
            onClick={onStart}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            Get Started
          </Button>
          <p className="text-gray-500 mt-4">
            Free and accessible for all students
          </p>
        </div>
      </div>
    </div>
  );
}
