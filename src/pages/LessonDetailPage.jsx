import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { useOpenAI } from '../hooks/useOpenAI';
import { 
  ArrowLeft, 
  Clock, 
  Star, 
  CheckCircle, 
  XCircle, 
  Trophy,
  RefreshCw,
  Lightbulb
} from 'lucide-react';

const LessonDetailPage = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { user, updateUser } = useUser();
  const { generateInteractiveLesson, loading, error } = useOpenAI();
  
  const [lesson, setLesson] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);

  // Predefined lesson data
  const lessonData = {
    "blockchain-basics": {
      title: "What is Blockchain?",
      description: "Understand the fundamental concepts of blockchain technology",
      duration: "15 min",
      level: "beginner"
    },
    "cryptocurrencies": {
      title: "Understanding Cryptocurrencies",
      description: "Learn what cryptocurrencies are and how they work",
      duration: "20 min",
      level: "beginner"
    },
    "smart-contracts": {
      title: "Smart Contracts Explained",
      description: "Discover how smart contracts automate agreements",
      duration: "25 min",
      level: "intermediate"
    }
  };

  useEffect(() => {
    const loadLesson = async () => {
      if (!lessonData[lessonId]) {
        navigate('/lessons');
        return;
      }

      try {
        const content = await generateInteractiveLesson(
          lessonData[lessonId].title,
          user?.knowledgeLevel || 'beginner'
        );
        
        // Parse the AI-generated content or use fallback
        let parsedContent;
        try {
          parsedContent = JSON.parse(content);
        } catch {
          // Fallback content if AI response isn't valid JSON
          parsedContent = createFallbackLesson(lessonId);
        }
        
        setLesson({
          ...lessonData[lessonId],
          ...parsedContent
        });
      } catch (err) {
        console.error('Error loading lesson:', err);
        setLesson({
          ...lessonData[lessonId],
          ...createFallbackLesson(lessonId)
        });
      }
    };

    loadLesson();
  }, [lessonId, user?.knowledgeLevel, generateInteractiveLesson, navigate]);

  const createFallbackLesson = (id) => {
    const fallbacks = {
      "blockchain-basics": {
        explanation: "Think of blockchain as a digital ledger book that's shared among many people. Instead of one person keeping track of transactions, everyone has a copy. When someone wants to add a new transaction, the majority must agree it's valid. This makes it very secure because you'd need to trick most people to fake a transaction, which is nearly impossible.",
        concepts: [
          "Decentralization: No single authority controls the blockchain",
          "Transparency: All transactions are visible to everyone",
          "Immutability: Once recorded, data cannot be easily changed"
        ],
        questions: [
          {
            question: "What makes blockchain secure?",
            options: [
              "It's stored on one super-secure computer",
              "Everyone has a copy and must agree on changes",
              "It uses very strong passwords",
              "Only banks can access it"
            ],
            correct: 1,
            explanation: "Blockchain's security comes from its distributed nature - since everyone has a copy and must agree on changes, it's extremely difficult to tamper with."
          },
          {
            question: "What does 'decentralized' mean in blockchain?",
            options: [
              "The data is scattered randomly",
              "No single entity controls the entire network",
              "It only works in certain locations",
              "It's managed by multiple banks"
            ],
            correct: 1,
            explanation: "Decentralized means no single authority or entity has complete control over the blockchain network."
          }
        ],
        example: "Imagine you and your friends are splitting dinner bills. Instead of one person keeping track of who owes what, everyone writes down each transaction in their own notebook. Before adding a new entry, everyone compares their notebooks to make sure they match. This way, no one can cheat or 'forget' to record a payment."
      },
      "cryptocurrencies": {
        explanation: "Cryptocurrency is digital money that uses blockchain technology. Unlike traditional money controlled by banks and governments, cryptocurrencies operate on decentralized networks. Think of it like digital coins that exist only on computers, but everyone agrees they have value.",
        concepts: [
          "Digital Currency: Money that exists only in digital form",
          "Mining: The process of creating new cryptocurrency and validating transactions",
          "Wallet: A digital tool to store and manage your cryptocurrency"
        ],
        questions: [
          {
            question: "What makes cryptocurrency different from regular money?",
            options: [
              "It's controlled by banks",
              "It only exists digitally and is decentralized",
              "It's made of special materials",
              "It can only be used online"
            ],
            correct: 1,
            explanation: "Cryptocurrency is purely digital and operates without central authority like banks or governments."
          },
          {
            question: "What is cryptocurrency mining?",
            options: [
              "Digging for digital coins underground",
              "Stealing cryptocurrency from others",
              "Validating transactions and creating new coins",
              "Converting regular money to cryptocurrency"
            ],
            correct: 2,
            explanation: "Mining involves using computer power to validate transactions and create new cryptocurrency as a reward."
          }
        ],
        example: "Think of cryptocurrency like tokens at an arcade. You exchange real money for tokens, which you can then use within that arcade system. The difference is that cryptocurrency tokens can be used across many different 'arcades' (services) and can be traded with other people."
      },
      "smart-contracts": {
        explanation: "Smart contracts are like digital agreements that automatically execute when certain conditions are met. Imagine a vending machine - you put in money, select an item, and automatically receive your product without needing a person to facilitate the transaction.",
        concepts: [
          "Automation: Contracts execute automatically when conditions are met",
          "Trustless: No need to trust the other party - the code ensures execution",
          "Programmable: Can be customized for complex conditions and outcomes"
        ],
        questions: [
          {
            question: "What's the main advantage of smart contracts?",
            options: [
              "They're written on paper",
              "They execute automatically without intermediaries",
              "They're always free to use",
              "They can be changed anytime"
            ],
            correct: 1,
            explanation: "Smart contracts automatically execute when conditions are met, removing the need for intermediaries and reducing the possibility of disputes."
          },
          {
            question: "Why are smart contracts called 'trustless'?",
            options: [
              "Nobody trusts them",
              "You don't need to trust the other party because code enforces the agreement",
              "They're not reliable",
              "They work without the internet"
            ],
            correct: 1,
            explanation: "They're 'trustless' because you don't need to trust the other party - the smart contract code automatically enforces the agreement."
          }
        ],
        example: "Imagine renting an apartment with a smart contract. When you send the security deposit and first month's rent, the smart contract automatically gives you the door code. When your lease ends, if there's no damage (verified through photos), you automatically get your deposit back. No landlord can unfairly keep your money."
      }
    };

    return fallbacks[id] || fallbacks["blockchain-basics"];
  };

  const handleAnswerSelect = (questionIndex, optionIndex) => {
    setAnswers({
      ...answers,
      [questionIndex]: optionIndex
    });
  };

  const checkAnswers = () => {
    setShowResults(true);
    const correct = lesson.questions.filter((q, i) => answers[i] === q.correct).length;
    const passed = correct >= lesson.questions.length * 0.6; // 60% to pass
    
    if (passed && user && !user.completedLessons?.includes(lessonId)) {
      const updatedLessons = [...(user.completedLessons || []), lessonId];
      updateUser({ completedLessons: updatedLessons });
      setLessonCompleted(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setShowResults(false);
  };

  const steps = lesson ? [
    { title: "Introduction", content: "explanation" },
    { title: "Key Concepts", content: "concepts" },
    { title: "Practice Questions", content: "questions" },
    { title: "Real-World Example", content: "example" }
  ] : [];

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="h-8 w-8 text-primary-500 animate-spin mr-3" />
          <span className="text-lg text-gray-600">Loading your personalized lesson...</span>
        </div>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Failed to load lesson</h2>
          <p className="text-gray-600 mb-4">There was an error loading this lesson. Please try again.</p>
          <button onClick={() => navigate('/lessons')} className="btn btn-primary">
            Back to Lessons
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate('/lessons')}
          className="flex items-center text-gray-600 hover:text-primary-500 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Lessons
        </button>
        
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            {lesson.duration}
          </div>
          <div className="flex items-center">
            <Star className="h-4 w-4 mr-1" />
            {lesson.level}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold text-gray-900">{lesson.title}</h1>
          <span className="text-sm text-gray-500">
            Step {currentStep + 1} of {steps.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Lesson Content */}
      <div className="card mb-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {steps[currentStep]?.title}
          </h2>
        </div>

        {/* Step Content */}
        {currentStep === 0 && (
          <div className="prose max-w-none">
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
              <div className="flex">
                <Lightbulb className="h-5 w-5 text-blue-400 mt-0.5 mr-3" />
                <p className="text-blue-800">{lesson.explanation}</p>
              </div>
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div className="space-y-4">
            {lesson.concepts?.map((concept, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                    {index + 1}
                  </div>
                  <p className="text-gray-700">{concept}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            {lesson.questions?.map((question, qIndex) => (
              <div key={qIndex} className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Question {qIndex + 1}: {question.question}
                </h3>
                
                <div className="space-y-2">
                  {question.options?.map((option, oIndex) => (
                    <button
                      key={oIndex}
                      onClick={() => handleAnswerSelect(qIndex, oIndex)}
                      disabled={showResults}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        showResults
                          ? oIndex === question.correct
                            ? 'bg-green-50 border-green-300 text-green-800'
                            : answers[qIndex] === oIndex
                            ? 'bg-red-50 border-red-300 text-red-800'
                            : 'bg-gray-50 border-gray-200 text-gray-500'
                          : answers[qIndex] === oIndex
                          ? 'bg-primary-50 border-primary-300'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center">
                        <span className="mr-3 font-medium">
                          {String.fromCharCode(65 + oIndex)}.
                        </span>
                        {option}
                        {showResults && oIndex === question.correct && (
                          <CheckCircle className="h-5 w-5 text-green-500 ml-auto" />
                        )}
                        {showResults && answers[qIndex] === oIndex && oIndex !== question.correct && (
                          <XCircle className="h-5 w-5 text-red-500 ml-auto" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {showResults && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-blue-800 text-sm">
                      <strong>Explanation:</strong> {question.explanation}
                    </p>
                  </div>
                )}
              </div>
            ))}

            {!showResults && Object.keys(answers).length === lesson.questions?.length && (
              <button onClick={checkAnswers} className="btn btn-primary w-full">
                Check Answers
              </button>
            )}

            {showResults && (
              <div className="text-center space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-lg font-semibold text-gray-900">
                    Score: {lesson.questions?.filter((q, i) => answers[i] === q.correct).length} / {lesson.questions?.length}
                  </p>
                  {lessonCompleted && (
                    <div className="flex items-center justify-center mt-2 text-green-600">
                      <Trophy className="h-5 w-5 mr-2" />
                      <span className="font-medium">Lesson Completed!</span>
                    </div>
                  )}
                </div>
                <button onClick={resetQuiz} className="btn btn-outline">
                  Try Again
                </button>
              </div>
            )}
          </div>
        )}

        {currentStep === 3 && (
          <div className="prose max-w-none">
            <div className="bg-green-50 border-l-4 border-green-400 p-4">
              <h3 className="text-green-800 font-semibold mb-2">Real-World Example</h3>
              <p className="text-green-700">{lesson.example}</p>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className="btn btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        
        {currentStep < steps.length - 1 ? (
          <button
            onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
            className="btn btn-primary"
          >
            Next
          </button>
        ) : (
          <button
            onClick={() => navigate('/lessons')}
            className="btn btn-primary"
          >
            Complete Lesson
          </button>
        )}
      </div>
    </div>
  );
};

export default LessonDetailPage;