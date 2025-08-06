import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { 
  Blocks, 
  BookOpen, 
  Eye, 
  Code, 
  ArrowRight, 
  CheckCircle,
  Users,
  Star,
  Zap
} from 'lucide-react';

const LandingPage = () => {
  const { isAuthenticated } = useUser();

  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-primary-500" />,
      title: "Interactive Lessons",
      description: "Learn blockchain fundamentals through gamified, step-by-step tutorials designed for complete beginners."
    },
    {
      icon: <Eye className="h-8 w-8 text-primary-500" />,
      title: "Use Case Visualizer",
      description: "Explore real-world blockchain applications through interactive visualizations and simulations."
    },
    {
      icon: <Code className="h-8 w-8 text-primary-500" />,
      title: "App Templates",
      description: "Build blockchain applications with customizable no-code templates for common use cases."
    }
  ];

  const benefits = [
    "No technical background required",
    "Learn at your own pace",
    "Real-world examples and use cases",
    "Interactive and engaging content",
    "AI-powered personalized learning",
    "Free access to core features"
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Small Business Owner",
      content: "BlockchainBoost made blockchain accessible for the first time. I went from complete confusion to understanding how it could help my business."
    },
    {
      name: "Mike Rodriguez",
      role: "Marketing Manager",
      content: "The visualizations are incredible! I finally understand what blockchain actually does and why it matters."
    },
    {
      name: "Dr. Emily Watson",
      role: "Educator",
      content: "Perfect for introducing blockchain concepts. My students love the interactive approach."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Blocks className="h-16 w-16 text-primary-500" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              BlockchainBoost
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Demystify blockchain for anyone, anytime.
            </p>
            <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
              An AI-powered platform that simplifies blockchain fundamentals and use cases 
              for complete novices through interactive learning experiences.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to={isAuthenticated ? "/dashboard" : "/lessons"}
                className="btn btn-primary text-lg px-8 py-3 inline-flex items-center"
              >
                Start Learning
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/visualizer"
                className="btn btn-outline text-lg px-8 py-3"
              >
                Explore Use Cases
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Master Blockchain
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Three powerful tools designed to take you from blockchain novice to confident user
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose BlockchainBoost?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We believe blockchain education should be accessible, engaging, and practical. 
                Our platform removes the technical barriers and focuses on real understanding.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-secondary-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="text-center mb-6">
                <Zap className="h-12 w-12 text-primary-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Start Free Today</h3>
                <p className="text-gray-600">
                  Access core features at no cost. Upgrade when you're ready for advanced tools.
                </p>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="h-4 w-4 text-secondary-500 mr-2" />
                  Basic blockchain lessons
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="h-4 w-4 text-secondary-500 mr-2" />
                  Use case explorer
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="h-4 w-4 text-secondary-500 mr-2" />
                  Community support
                </div>
              </div>
              
              <Link
                to="/lessons"
                className="btn btn-primary w-full"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Users Say
            </h2>
            <div className="flex justify-center items-center space-x-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
              <span className="ml-2 text-gray-600">4.9/5 from 1,200+ users</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-secondary-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Master Blockchain?
          </h2>
          <p className="text-xl text-primary-50 mb-8">
            Join thousands of learners who've transformed their understanding of blockchain technology.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/lessons"
              className="bg-white text-primary-500 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors inline-flex items-center justify-center"
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/visualizer"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-primary-500 transition-colors"
            >
              Explore Examples
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;