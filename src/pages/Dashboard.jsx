import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { 
  BookOpen, 
  Eye, 
  Code, 
  Trophy, 
  Clock, 
  TrendingUp,
  ArrowRight,
  Star
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useUser();

  const stats = [
    {
      label: "Lessons Completed",
      value: user?.completedLessons?.length || 0,
      icon: <BookOpen className="h-5 w-5 text-primary-500" />,
      color: "text-primary-500"
    },
    {
      label: "Projects Saved",
      value: user?.savedProjects?.length || 0,
      icon: <Code className="h-5 w-5 text-secondary-500" />,
      color: "text-secondary-500"
    },
    {
      label: "Learning Streak",
      value: "3 days",
      icon: <TrendingUp className="h-5 w-5 text-yellow-500" />,
      color: "text-yellow-500"
    }
  ];

  const recentLessons = [
    {
      id: "blockchain-basics",
      title: "What is Blockchain?",
      progress: 100,
      duration: "15 min",
      completed: true
    },
    {
      id: "cryptocurrencies",
      title: "Understanding Cryptocurrencies",
      progress: 60,
      duration: "20 min",
      completed: false
    },
    {
      id: "smart-contracts",
      title: "Smart Contracts Explained",
      progress: 0,
      duration: "25 min",
      completed: false
    }
  ];

  const recommendedActions = [
    {
      title: "Continue Learning",
      description: "Complete your next blockchain lesson",
      action: "Go to Lessons",
      link: "/lessons",
      icon: <BookOpen className="h-5 w-5" />,
      color: "bg-primary-500"
    },
    {
      title: "Explore Use Cases",
      description: "Discover how blockchain is used in different industries",
      action: "Open Visualizer",
      link: "/visualizer",
      icon: <Eye className="h-5 w-5" />,
      color: "bg-secondary-500"
    },
    {
      title: "Build Something",
      description: "Try creating with our no-code templates",
      action: "Browse Templates",
      link: "/templates",
      icon: <Code className="h-5 w-5" />,
      color: "bg-purple-500"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}! 👋
        </h1>
        <p className="text-gray-600">
          Continue your blockchain learning journey. You're doing great!
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid sm:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-gray-50`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Progress */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Your Progress</h2>
              <Link 
                to="/lessons"
                className="text-primary-500 hover:text-primary-600 text-sm font-medium"
              >
                View All
              </Link>
            </div>

            <div className="space-y-4">
              {recentLessons.map((lesson) => (
                <div key={lesson.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{lesson.title}</h3>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-500">{lesson.duration}</span>
                      {lesson.completed && (
                        <Trophy className="h-4 w-4 text-yellow-500" />
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          lesson.completed ? 'bg-secondary-500' : 'bg-primary-500'
                        }`}
                        style={{ width: `${lesson.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-500">{lesson.progress}%</span>
                  </div>
                  
                  {!lesson.completed && (
                    <Link
                      to={`/lessons/${lesson.id}`}
                      className="mt-3 text-primary-500 hover:text-primary-600 text-sm font-medium inline-flex items-center"
                    >
                      Continue
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
            
            <div className="space-y-4">
              {recommendedActions.map((action, index) => (
                <Link
                  key={index}
                  to={action.link}
                  className="block p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all"
                >
                  <div className="flex items-start space-x-3">
                    <div className={`${action.color} p-2 rounded-lg text-white flex-shrink-0`}>
                      {action.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 mb-1">{action.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{action.description}</p>
                      <span className="text-sm text-primary-500 font-medium">
                        {action.action} →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Knowledge Level */}
          <div className="card mt-6">
            <h3 className="font-semibold text-gray-900 mb-4">Your Knowledge Level</h3>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-3">
                <Star className="h-8 w-8 text-primary-500" />
              </div>
              <p className="font-medium text-gray-900 capitalize">{user?.knowledgeLevel}</p>
              <p className="text-sm text-gray-600 mt-1">
                {user?.knowledgeLevel === 'beginner' && "Building your foundation"}
                {user?.knowledgeLevel === 'intermediate' && "Growing your understanding"}
                {user?.knowledgeLevel === 'advanced' && "Mastering the concepts"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;