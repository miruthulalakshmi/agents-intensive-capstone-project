import { useState, useRef, useEffect } from 'react';
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { ArrowLeft, Send, Sparkles, BookOpen, Lightbulb } from "lucide-react";
import { LearningProfile, Message } from '../App';

type TutorProps = {
  profile: LearningProfile;
  messages: Message[];
  onAddMessage: (message: Message) => void;
  onNavigate: (view: 'dashboard') => void;
};

export function Tutor({ profile, messages, onAddMessage, onNavigate }: TutorProps) {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Welcome message on first load
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        id: 'welcome',
        role: 'assistant',
        content: `Hi ${profile.name}! 👋 I'm your AI tutor. I'm here to help you understand any concept in a simple, clear way. What would you like to learn about today?`,
        timestamp: new Date().toISOString(),
      };
      onAddMessage(welcomeMessage);
    }
  }, []);

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for math-related questions
    if (lowerMessage.includes('algebra') || lowerMessage.includes('equation')) {
      return `Great question about algebra! Let me break this down simply:\n\nAlgebra is like a puzzle where letters (like x or y) represent unknown numbers. Think of it as a mystery you're solving!\n\nFor example:\n• If x + 5 = 10, we're asking "what number plus 5 equals 10?"\n• To solve it, we do the opposite: 10 - 5 = 5, so x = 5\n\nThe key is: whatever you do to one side, do to the other side too!\n\nWould you like me to explain a specific type of algebra problem?`;
    }
    
    if (lowerMessage.includes('photosynthesis') || lowerMessage.includes('plant')) {
      return `Let me explain photosynthesis in a simple way! 🌱\n\nPhotosynthesis is how plants make their own food. Think of it like this:\n\nPlants are like little factories that:\n1. Take in sunlight (their energy source)\n2. Absorb water from their roots\n3. Pull in carbon dioxide from the air\n4. Use all of these to create sugar (their food!) and release oxygen\n\nYou can remember it with this simple equation:\nSunlight + Water + CO₂ → Sugar + Oxygen\n\nThat oxygen they release? That's what we breathe! So plants help us while they feed themselves. Pretty cool, right?\n\nWhat else would you like to know about plants or science?`;
    }
    
    if (lowerMessage.includes('essay') || lowerMessage.includes('writing')) {
      return `Writing a great essay is easier than you think! Here's my simple formula:\n\n📝 The Essay Structure:\n\n1. **Introduction** (1 paragraph)\n   - Start with a hook (interesting fact or question)\n   - State your main point (thesis)\n\n2. **Body** (2-3 paragraphs)\n   - One main idea per paragraph\n   - Support each idea with examples or evidence\n   - Explain why it matters\n\n3. **Conclusion** (1 paragraph)\n   - Summarize your main points\n   - End with a strong final thought\n\nTip: Write your body paragraphs first, then your intro and conclusion!\n\nWhat type of essay are you working on? I can give more specific tips!`;
    }
    
    if (lowerMessage.includes('study') || lowerMessage.includes('focus')) {
      return `Great question! Here are my top study tips, especially for ${profile.learningStyle} learners:\n\n✨ Study Smart, Not Hard:\n\n1. **Use the Pomodoro Technique**: Study for 25 minutes, break for 5 minutes\n2. **Active Recall**: Test yourself instead of just re-reading\n3. **Space It Out**: Study a little bit each day rather than cramming\n4. **Teach Someone**: Explain concepts to a friend or family member\n5. **Take Care of Yourself**: Good sleep and breaks are essential!\n\nBased on your profile, I also recommend ${
      profile.learningStyle === 'visual' ? 'using diagrams and flashcards' :
      profile.learningStyle === 'auditory' ? 'reading notes aloud and discussing with others' :
      profile.learningStyle === 'reading' ? 'making summary notes and lists' :
      'doing practice problems and hands-on activities'
    }.\n\nWhat specific subject do you need help studying?`;
    }
    
    // Default response
    return `I'd be happy to help you with that! Let me try to explain it simply.\n\nBased on your learning style (${profile.learningStyle}), I recommend approaching this topic by ${
      profile.learningStyle === 'visual' ? 'creating visual diagrams or watching explanatory videos' :
      profile.learningStyle === 'auditory' ? 'discussing it out loud or listening to explanations' :
      profile.learningStyle === 'reading' ? 'taking detailed notes and making written summaries' :
      'practicing with hands-on examples and exercises'
    }.\n\nCould you tell me more specifically what part you're struggling with? For example:\n• Do you need help understanding the concept?\n• Are you looking for study strategies?\n• Do you need help with homework or practice problems?\n\nThe more specific you are, the better I can help! 😊`;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: input,
      timestamp: new Date().toISOString(),
    };
    onAddMessage(userMessage);
    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const assistantMessage: Message = {
        id: `msg-${Date.now()}-assistant`,
        role: 'assistant',
        content: generateResponse(input),
        timestamp: new Date().toISOString(),
      };
      onAddMessage(assistantMessage);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickPrompts = [
    "Help me understand algebra",
    "Explain photosynthesis simply",
    "How do I write a good essay?",
    "Tips for staying focused while studying"
  ];

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto h-[calc(100vh-4rem)] flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-4xl">AI Tutor</h1>
              <Sparkles className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-gray-600">Ask me anything - I'll explain it simply!</p>
          </div>
          <Badge className="bg-green-500">Online</Badge>
        </div>

        {/* Messages Area */}
        <Card className="flex-1 p-6 mb-4 overflow-y-auto bg-white/80 backdrop-blur">
          <div className="space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl p-4 ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  <p
                    className={`mt-2 ${
                      message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}
                  >
                    {new Date(message.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                {message.role === 'user' && (
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white">{profile.name[0].toUpperCase()}</span>
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div className="bg-gray-100 rounded-2xl p-4">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </Card>

        {/* Quick Prompts */}
        {messages.length <= 1 && (
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
              <p className="text-gray-600">Try asking:</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {quickPrompts.map((prompt, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="text-left justify-start h-auto py-3 px-4"
                  onClick={() => setInput(prompt)}
                >
                  {prompt}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about your subjects..."
            className="flex-1"
            disabled={isTyping}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
