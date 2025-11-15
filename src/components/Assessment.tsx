import { useState } from 'react';
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Textarea } from "./ui/textarea";
import { LearningProfile } from '../App';
import { ChevronRight, ChevronLeft } from "lucide-react";

type AssessmentProps = {
  onComplete: (profile: LearningProfile) => void;
};

export function Assessment({ onComplete }: AssessmentProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    grade: '',
    subjects: [] as string[],
    learningStyle: '',
    goals: '',
    weakAreas: [] as string[],
  });

  const subjects = ['Mathematics', 'Science', 'English', 'History', 'Geography', 'Computer Science', 'Languages'];
  const learningStyles = [
    { value: 'visual', label: 'Visual', description: 'I learn best with diagrams, charts, and images' },
    { value: 'auditory', label: 'Auditory', description: 'I learn best by listening and discussing' },
    { value: 'reading', label: 'Reading/Writing', description: 'I learn best by reading and taking notes' },
    { value: 'kinesthetic', label: 'Hands-on', description: 'I learn best by doing and practicing' },
  ];
  const commonWeakAreas = ['Time Management', 'Test Anxiety', 'Focus & Concentration', 'Understanding Complex Concepts', 'Memory Retention'];

  const handleSubjectToggle = (subject: string) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter(s => s !== subject)
        : [...prev.subjects, subject]
    }));
  };

  const handleWeakAreaToggle = (area: string) => {
    setFormData(prev => ({
      ...prev,
      weakAreas: prev.weakAreas.includes(area)
        ? prev.weakAreas.filter(a => a !== area)
        : [...prev.weakAreas, area]
    }));
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    onComplete(formData as LearningProfile);
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.name.trim() !== '' && formData.grade !== '';
      case 2:
        return formData.subjects.length > 0;
      case 3:
        return formData.learningStyle !== '';
      case 4:
        return formData.goals.trim() !== '';
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-8 bg-white/90 backdrop-blur">
        <div className="mb-8">
          <h2 className="text-3xl mb-2">Let's Get to Know You</h2>
          <p className="text-gray-600">This helps us personalize your learning experience</p>
          <div className="flex gap-2 mt-4">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-2 flex-1 rounded-full transition-colors ${
                  s <= step ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <h3 className="text-xl">Basic Information</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">What's your name?</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="grade">What grade are you in?</Label>
                <Input
                  id="grade"
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                  placeholder="e.g., 9th Grade, Year 10, etc."
                  className="mt-2"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h3 className="text-xl">Your Subjects</h3>
            <p className="text-gray-600">Select all subjects you're currently studying</p>
            <div className="grid grid-cols-2 gap-3">
              {subjects.map((subject) => (
                <label
                  key={subject}
                  className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    formData.subjects.includes(subject)
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Checkbox
                    checked={formData.subjects.includes(subject)}
                    onCheckedChange={() => handleSubjectToggle(subject)}
                  />
                  <span>{subject}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h3 className="text-xl">How Do You Learn Best?</h3>
            <p className="text-gray-600">Choose the learning style that resonates most with you</p>
            <div className="space-y-3">
              {learningStyles.map((style) => (
                <label
                  key={style.value}
                  className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    formData.learningStyle === style.value
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="learningStyle"
                    value={style.value}
                    checked={formData.learningStyle === style.value}
                    onChange={(e) => setFormData({ ...formData, learningStyle: e.target.value })}
                    className="mt-1"
                  />
                  <div>
                    <div>{style.label}</div>
                    <p className="text-gray-600">{style.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl mb-2">Your Learning Goals</h3>
              <p className="text-gray-600 mb-4">What would you like to achieve?</p>
              <Textarea
                value={formData.goals}
                onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                placeholder="e.g., Improve my math grades, prepare for exams, understand science better..."
                rows={4}
              />
            </div>
            <div>
              <h3 className="text-xl mb-2">Areas You'd Like Help With (Optional)</h3>
              <div className="space-y-2">
                {commonWeakAreas.map((area) => (
                  <label
                    key={area}
                    className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                  >
                    <Checkbox
                      checked={formData.weakAreas.includes(area)}
                      onCheckedChange={() => handleWeakAreaToggle(area)}
                    />
                    <span>{area}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 1}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          {step < 4 ? (
            <Button
              onClick={handleNext}
              disabled={!isStepValid()}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!isStepValid()}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Complete Assessment
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
