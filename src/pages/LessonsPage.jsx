import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { 
  BookOpen, 
  Clock, 
  Trophy, 
  Star, 
  Play, 
  CheckCircle,
  Lock,
  Filter
} from 'lucide-react';

const LessonsPage = () => {
  const { user } = useUser();
  const [selectedLevel, setSelectedLevel] = useState('all');

  const lessons = [
    {
      id: "blockchain-basics",
      title: "What is Blockchain?",
      description: "Understand the fundamental concepts of blockchain technology using simple analogies and real-world examples.",
      duration: "15 min",
      level: "beginner",
      difficulty: 1,
      topics: ["Blockchain", "Distributed Ledger", "Decentralization"],
      completed: user?.completedLessons?.includes("blockchain-basics") || false,
      locked: false
    },
    {
      id: "cryptocurrencies",
      title: "Understanding Cryptocurrencies",
      description: "Learn what cryptocurrencies are, how they work, and why they matter in today's digital economy.",
      duration: "20 min",
      level: "beginner",
      difficulty: 2,
      topics: ["Bitcoin", "Digital Currency", "Mining"],
      completed: user?.completedLessons?.includes("cryptocurrencies") || false,
      locked: false
    },
    {
      id: "smart-contracts",
      title: "Smart Contracts Explained",
      description: "Discover how smart contracts automate agreements and enable trustless transactions.",
      duration: "25 min",
      level: "intermediate",
      difficulty: 3,
      topics: ["Ethereum", "Automation", "DApps"],
      completed: user?.completedLessons?.includes("smart-contracts") || false,
      locked: false
    },
    {
      id: "defi-basics",
      title: "Decentralized Finance (DeFi)",
      description: "Explore how blockchain is revolutionizing traditional financial services.",
      duration: "30 min",
      level: "intermediate",
      difficulty: 4,
      topics: ["DeFi", "Lending", "Trading"],
      completed: user?.completedLessons?.includes("defi-basics") || false,
      locked: false
    },
    {
      id: "nfts-explained",
      title: "NFTs and Digital Ownership",
      description: "Understand non-fungible tokens and how they create digital scarcity and ownership.",
      duration: "20 min",
      level: "intermediate",
      difficulty: 3,
      topics: ["NFTs", "Digital Art", "Ownership"],
      completed: user?.completedLessons?.includes("nfts-explained") || false,
      locked: false
    },
    {
      id: "dao-governance",
      title: "DAOs and Decentralized Governance",
      description: "Learn about Decentralized Autonomous Organizations and community-driven decision making.",
      duration: "35 min",
      level: "advanced",
      difficulty: 5,
      topics: ["DAO", "Governance", "Voting"],
      completed: user?.completedLessons?.includes("dao-governance") || false,
      locked: !user?.completedLessons?.includes("smart-contracts")
    }
  ];

  const levels = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const filteredLessons = selectedLevel === 'all' 
    ? lessons 
    : lessons.filter(lesson => lesson.level === selectedLevel);

  const getDifficultyStars = (difficulty) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`h-3 w-3 ${
          i < difficulty ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`} 
      />
    ));
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'beginner': return 'text-green-600 bg-green-50';
      case 'intermediate': return 'text-yellow-600 bg-yellow-50';
      case 'advanced': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Blockchain 101 Interactive Lessons
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Master blockchain fundamentals through step-by-step interactive tutorials designed for complete beginners.
        </p>

        {/* Filter */}
        <div className="flex items-center space-x-4">
          <Filter className="h-5 w-5 text-gray-500" />
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {levels.map(level => (
              <option key={level.value} value={level.value}>
                {level.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Progress Overview */}
      {user && (
        <div className="card mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Your Progress</h3>
              <p className="text-gray-600">
                {user.completedLessons?.length || 0} of {lessons.length} lessons completed
              </p>
            </div>
            <div className="text-right">
              <div className="w-32 h-2 bg-gray-200 rounded-full mb-2">
                <div 
                  className="h-2 bg-primary-500 rounded-full"
                  style={{ 
                    width: `${((user.completedLessons?.length || 0) / lessons.length) * 100}%` 
                  }}
                ></div>
              </div>
              <p className="text-sm text-gray-500">
                {Math.round(((user.completedLessons?.length || 0) / lessons.length) * 100)}% Complete
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Lessons Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map((lesson) => (
          <div key={lesson.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(lesson.level)}`}>
                {lesson.level}
              </div>
              <div className="flex items-center space-x-1">
                {getDifficultyStars(lesson.difficulty)}
              </div>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              {lesson.title}
            </h3>
            
            <p className="text-gray-600 mb-4 line-clamp-3">
              {lesson.description}
            </p>

            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="h-4 w-4 mr-1" />
                {lesson.duration}
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <BookOpen className="h-4 w-4 mr-1" />
                {lesson.topics.length} topics
              </div>
            </div>

            {/* Topics */}
            <div className="flex flex-wrap gap-2 mb-4">
              {lesson.topics.map((topic, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                >
                  {topic}
                </span>
              ))}
            </div>

            {/* Action Button */}
            <div className="mt-auto">
              {lesson.locked ? (
                <div className="flex items-center justify-center py-2 text-gray-400">
                  <Lock className="h-4 w-4 mr-2" />
                  <span className="text-sm">Complete previous lessons to unlock</span>
                </div>
              ) : lesson.completed ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-secondary-500">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    <span className="font-medium">Completed</span>
                  </div>
                  <Link
                    to={`/lessons/${lesson.id}`}
                    className="text-primary-500 hover:text-primary-600 font-medium text-sm"
                  >
                    Review
                  </Link>
                </div>
              ) : (
                <Link
                  to={`/lessons/${lesson.id}`}
                  className="btn btn-primary w-full flex items-center justify-center"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Lesson
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredLessons.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No lessons found</h3>
          <p className="text-gray-600">Try adjusting your filter to see more lessons.</p>
        </div>
      )}
    </div>
  );
};

export default LessonsPage;