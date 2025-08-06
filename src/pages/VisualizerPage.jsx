import React, { useState } from 'react';
import { useOpenAI } from '../hooks/useOpenAI';
import { 
  Search, 
  Eye, 
  RefreshCw, 
  Bookmark, 
  BookmarkPlus,
  ArrowRight,
  Building,
  Heart,
  Truck,
  DollarSign,
  Music,
  Shield
} from 'lucide-react';

const VisualizerPage = () => {
  const { generateUseCaseVisualization, loading, error } = useOpenAI();
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedUseCase, setSelectedUseCase] = useState('');
  const [customUseCase, setCustomUseCase] = useState('');
  const [visualization, setVisualization] = useState(null);
  const [savedUseCases, setSavedUseCases] = useState([]);

  const industries = [
    {
      id: 'finance',
      name: 'Finance',
      icon: <DollarSign className="h-6 w-6" />,
      useCases: [
        'Cross-border payments',
        'Digital identity verification',
        'Decentralized lending',
        'Trade finance',
        'Insurance claims'
      ]
    },
    {
      id: 'healthcare',
      name: 'Healthcare',
      icon: <Heart className="h-6 w-6" />,
      useCases: [
        'Medical records management',
        'Drug traceability',
        'Clinical trial data',
        'Health insurance claims',
        'Telemedicine credentials'
      ]
    },
    {
      id: 'supply-chain',
      name: 'Supply Chain',
      icon: <Truck className="h-6 w-6" />,
      useCases: [
        'Product authenticity verification',
        'Food safety tracking',
        'Ethical sourcing',
        'Inventory management',
        'Carbon footprint tracking'
      ]
    },
    {
      id: 'real-estate',
      name: 'Real Estate',
      icon: <Building className="h-6 w-6" />,
      useCases: [
        'Property ownership records',
        'Fractional ownership',
        'Rental agreements',
        'Property investment',
        'Land registry'
      ]
    },
    {
      id: 'entertainment',
      name: 'Entertainment',
      icon: <Music className="h-6 w-6" />,
      useCases: [
        'Digital content ownership',
        'Royalty distribution',
        'Event ticketing',
        'Gaming assets',
        'Artist collaboration'
      ]
    },
    {
      id: 'government',
      name: 'Government',
      icon: <Shield className="h-6 w-6" />,
      useCases: [
        'Digital voting',
        'Public records',
        'Identity management',
        'Tax collection',
        'Social services'
      ]
    }
  ];

  const handleVisualize = async () => {
    if (!selectedIndustry || (!selectedUseCase && !customUseCase)) {
      return;
    }

    const industry = industries.find(i => i.id === selectedIndustry)?.name;
    const useCase = customUseCase || selectedUseCase;

    try {
      const content = await generateUseCaseVisualization(industry, useCase);
      setVisualization({
        industry,
        useCase,
        content,
        id: Date.now()
      });
    } catch (err) {
      console.error('Error generating visualization:', err);
    }
  };

  const handleSaveUseCase = () => {
    if (visualization && !savedUseCases.find(saved => saved.id === visualization.id)) {
      setSavedUseCases([...savedUseCases, visualization]);
    }
  };

  const selectedIndustryData = industries.find(i => i.id === selectedIndustry);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Blockchain Use Case Visualizer
        </h1>
        <p className="text-lg text-gray-600">
          Explore real-world blockchain applications through interactive visualizations. 
          Discover how different industries are leveraging blockchain technology.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Controls Panel */}
        <div className="lg:col-span-1 space-y-6">
          {/* Industry Selection */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Industry</h3>
            <div className="grid grid-cols-2 gap-3">
              {industries.map((industry) => (
                <button
                  key={industry.id}
                  onClick={() => {
                    setSelectedIndustry(industry.id);
                    setSelectedUseCase('');
                    setCustomUseCase('');
                  }}
                  className={`p-3 rounded-lg border transition-colors text-left ${
                    selectedIndustry === industry.id
                      ? 'border-primary-300 bg-primary-50 text-primary-700'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {industry.icon}
                    <span className="font-medium text-sm">{industry.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Use Case Selection */}
          {selectedIndustryData && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {selectedIndustryData.name} Use Cases
              </h3>
              <div className="space-y-2">
                {selectedIndustryData.useCases.map((useCase, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setSelectedUseCase(useCase);
                      setCustomUseCase('');
                    }}
                    className={`w-full text-left p-3 rounded-lg border transition-colors ${
                      selectedUseCase === useCase
                        ? 'border-primary-300 bg-primary-50 text-primary-700'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {useCase}
                  </button>
                ))}
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Or describe your own use case:
                </label>
                <textarea
                  value={customUseCase}
                  onChange={(e) => {
                    setCustomUseCase(e.target.value);
                    if (e.target.value) setSelectedUseCase('');
                  }}
                  placeholder="Describe how blockchain could be used in this industry..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  rows="3"
                />
              </div>
            </div>
          )}

          {/* Generate Button */}
          <button
            onClick={handleVisualize}
            disabled={loading || !selectedIndustry || (!selectedUseCase && !customUseCase)}
            className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <Eye className="h-4 w-4 mr-2" />
                Visualize Use Case
              </div>
            )}
          </button>

          {/* Saved Use Cases */}
          {savedUseCases.length > 0 && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Saved Use Cases ({savedUseCases.length})
              </h3>
              <div className="space-y-2">
                {savedUseCases.slice(-5).map((saved) => (
                  <button
                    key={saved.id}
                    onClick={() => setVisualization(saved)}
                    className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="font-medium text-sm text-gray-900">
                      {saved.useCase}
                    </div>
                    <div className="text-xs text-gray-500">
                      {saved.industry}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Visualization Panel */}
        <div className="lg:col-span-2">
          {!visualization && !loading && (
            <div className="card h-96 flex items-center justify-center">
              <div className="text-center">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Ready to Explore?
                </h3>
                <p className="text-gray-600">
                  Select an industry and use case to see how blockchain technology 
                  is revolutionizing that sector.
                </p>
              </div>
            </div>
          )}

          {loading && (
            <div className="card h-96 flex items-center justify-center">
              <div className="text-center">
                <RefreshCw className="h-12 w-12 text-primary-500 animate-spin mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Generating Visualization
                </h3>
                <p className="text-gray-600">
                  Creating a detailed explanation of your selected use case...
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="card h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-red-500 text-4xl mb-4">⚠️</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Something went wrong
                </h3>
                <p className="text-gray-600 mb-4">
                  We couldn't generate the visualization. Please try again.
                </p>
                <button onClick={handleVisualize} className="btn btn-outline">
                  Try Again
                </button>
              </div>
            </div>
          )}

          {visualization && (
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    {visualization.useCase}
                  </h2>
                  <p className="text-gray-600">{visualization.industry} Industry</p>
                </div>
                <button
                  onClick={handleSaveUseCase}
                  disabled={savedUseCases.find(saved => saved.id === visualization.id)}
                  className="flex items-center space-x-2 text-primary-500 hover:text-primary-600 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  {savedUseCases.find(saved => saved.id === visualization.id) ? (
                    <Bookmark className="h-5 w-5" />
                  ) : (
                    <BookmarkPlus className="h-5 w-5" />
                  )}
                  <span className="text-sm font-medium">
                    {savedUseCases.find(saved => saved.id === visualization.id) ? 'Saved' : 'Save'}
                  </span>
                </button>
              </div>

              <div className="prose max-w-none">
                <div className="whitespace-pre-line text-gray-700">
                  {visualization.content}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    Want to explore more use cases in this industry?
                  </p>
                  <button
                    onClick={() => {
                      setSelectedUseCase('');
                      setCustomUseCase('');
                      setVisualization(null);
                    }}
                    className="flex items-center text-primary-500 hover:text-primary-600 text-sm font-medium"
                  >
                    Explore More
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VisualizerPage;