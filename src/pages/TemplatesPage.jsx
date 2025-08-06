import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { 
  Code, 
  Download, 
  Star, 
  Clock, 
  Users, 
  Zap,
  Lock,
  CheckCircle,
  ExternalLink,
  Layers,
  Shield,
  Coins
} from 'lucide-react';

const TemplatesPage = () => {
  const { createSession } = usePaymentContext();
  const [paidTemplates, setPaidTemplates] = useState(new Set());
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Templates' },
    { value: 'marketplace', label: 'Marketplace' },
    { value: 'finance', label: 'Finance' },
    { value: 'supply-chain', label: 'Supply Chain' },
    { value: 'governance', label: 'Governance' },
    { value: 'gaming', label: 'Gaming' }
  ];

  const templates = [
    {
      id: 'nft-marketplace',
      title: 'NFT Marketplace',
      description: 'Complete marketplace for buying, selling, and trading NFTs with wallet integration and smart contract functionality.',
      category: 'marketplace',
      difficulty: 'Intermediate',
      buildTime: '2-3 hours',
      price: 'Free',
      features: [
        'Wallet Connection',
        'NFT Minting',
        'Marketplace UI',
        'Smart Contracts'
      ],
      technologies: ['React', 'Ethereum', 'IPFS', 'MetaMask'],
      downloads: 1250,
      rating: 4.8,
      isPremium: false
    },
    {
      id: 'defi-lending',
      title: 'DeFi Lending Platform',
      description: 'Decentralized lending and borrowing platform with interest rates, collateral management, and liquidity pools.',
      category: 'finance',
      difficulty: 'Advanced',
      buildTime: '4-6 hours',
      price: '$5',
      features: [
        'Lending Pools',
        'Interest Calculation',
        'Collateral Management',
        'Liquidation System'
      ],
      technologies: ['Solidity', 'Web3.js', 'Compound Protocol', 'React'],
      downloads: 850,
      rating: 4.9,
      isPremium: true
    },
    {
      id: 'supply-tracker',
      title: 'Supply Chain Tracker',
      description: 'Track products from manufacture to delivery with QR codes, blockchain verification, and transparency features.',
      category: 'supply-chain',
      difficulty: 'Beginner',
      buildTime: '1-2 hours',
      price: 'Free',
      features: [
        'Product Tracking',
        'QR Code Generation',
        'Verification System',
        'History Timeline'
      ],
      technologies: ['React', 'Node.js', 'MongoDB', 'Blockchain API'],
      downloads: 2100,
      rating: 4.6,
      isPremium: false
    },
    {
      id: 'dao-governance',
      title: 'DAO Governance Platform',
      description: 'Decentralized governance system with proposal creation, voting mechanisms, and treasury management.',
      category: 'governance',
      difficulty: 'Advanced',
      buildTime: '3-5 hours',
      price: '$8',
      features: [
        'Proposal System',
        'Token-based Voting',
        'Treasury Management',
        'Member Dashboard'
      ],
      technologies: ['Solidity', 'React', 'Ethereum', 'IPFS'],
      downloads: 650,
      rating: 4.7,
      isPremium: true
    },
    {
      id: 'payment-gateway',
      title: 'Crypto Payment Gateway',
      description: 'Accept cryptocurrency payments with multiple coin support, payment tracking, and merchant dashboard.',
      category: 'finance',
      difficulty: 'Intermediate',
      buildTime: '2-4 hours',
      price: '$3',
      features: [
        'Multi-coin Support',
        'Payment Processing',
        'Merchant Dashboard',
        'Transaction History'
      ],
      technologies: ['React', 'Node.js', 'Web3', 'Payment APIs'],
      downloads: 950,
      rating: 4.5,
      isPremium: true
    },
    {
      id: 'token-launchpad',
      title: 'Token Launchpad',
      description: 'Launch your own cryptocurrency tokens with customizable parameters, presale functionality, and liquidity management.',
      category: 'finance',
      difficulty: 'Advanced',
      buildTime: '4-7 hours',
      price: '$12',
      features: [
        'Token Creation',
        'Presale System',
        'Liquidity Management',
        'Investor Dashboard'
      ],
      technologies: ['Solidity', 'React', 'Uniswap', 'Ethereum'],
      downloads: 420,
      rating: 4.9,
      isPremium: true
    },
    {
      id: 'blockchain-game',
      title: 'Play-to-Earn Game',
      description: 'Simple blockchain-based game with NFT rewards, player progression, and marketplace integration.',
      category: 'gaming',
      difficulty: 'Intermediate',
      buildTime: '3-4 hours',
      price: 'Free',
      features: [
        'Game Mechanics',
        'NFT Rewards',
        'Player Profiles',
        'Leaderboards'
      ],
      technologies: ['React', 'Phaser.js', 'Ethereum', 'MetaMask'],
      downloads: 1800,
      rating: 4.4,
      isPremium: false
    },
    {
      id: 'identity-verification',
      title: 'Digital Identity System',
      description: 'Decentralized identity verification system with credential management and privacy-preserving features.',
      category: 'governance',
      difficulty: 'Advanced',
      buildTime: '5-8 hours',
      price: '$15',
      features: [
        'Identity Verification',
        'Credential Management',
        'Privacy Features',
        'Integration APIs'
      ],
      technologies: ['Solidity', 'React', 'IPFS', 'Zero-Knowledge Proofs'],
      downloads: 320,
      rating: 4.8,
      isPremium: true
    }
  ];

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(template => template.category === selectedCategory);

  const handlePurchase = async (template) => {
    try {
      await createSession(template.price);
      setPaidTemplates(prev => new Set([...prev, template.id]));
      // In a real app, this would trigger the download
      alert(`Template "${template.title}" purchased successfully! Download will begin shortly.`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please make sure your wallet is connected and try again.');
    }
  };

  const handleFreeDownload = (template) => {
    // Simulate download for free templates
    alert(`Downloading "${template.title}" template...`);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-600 bg-green-50';
      case 'Intermediate': return 'text-yellow-600 bg-yellow-50';
      case 'Advanced': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'marketplace': return <Layers className="h-4 w-4" />;
      case 'finance': return <Coins className="h-4 w-4" />;
      case 'supply-chain': return <Shield className="h-4 w-4" />;
      case 'governance': return <Users className="h-4 w-4" />;
      case 'gaming': return <Zap className="h-4 w-4" />;
      default: return <Code className="h-4 w-4" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Blockchain App Templates
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Kickstart your blockchain development with professional, customizable templates. 
          From simple marketplaces to complex DeFi protocols.
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === category.value
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="card hover:shadow-lg transition-shadow">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                {getCategoryIcon(template.category)}
                <span className="text-sm text-gray-500 capitalize">
                  {template.category.replace('-', ' ')}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="text-sm text-gray-600">{template.rating}</span>
              </div>
            </div>

            {/* Title and Description */}
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {template.title}
            </h3>
            <p className="text-gray-600 mb-4 line-clamp-3">
              {template.description}
            </p>

            {/* Metadata */}
            <div className="flex items-center justify-between mb-4">
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(template.difficulty)}`}>
                {template.difficulty}
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="h-4 w-4 mr-1" />
                {template.buildTime}
              </div>
            </div>

            {/* Features */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Key Features:</h4>
              <div className="grid grid-cols-2 gap-1">
                {template.features.slice(0, 4).map((feature, index) => (
                  <div key={index} className="flex items-center text-xs text-gray-600">
                    <CheckCircle className="h-3 w-3 text-green-500 mr-1 flex-shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="mb-4">
              <div className="flex flex-wrap gap-1">
                {template.technologies.slice(0, 3).map((tech, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                  >
                    {tech}
                  </span>
                ))}
                {template.technologies.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                    +{template.technologies.length - 3} more
                  </span>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
              <div className="flex items-center">
                <Download className="h-4 w-4 mr-1" />
                {template.downloads.toLocaleString()} downloads
              </div>
              <div className="font-semibold text-gray-900">
                {template.price}
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-auto">
              {template.isPremium ? (
                paidTemplates.has(template.id) ? (
                  <button
                    onClick={() => handleFreeDownload(template)}
                    className="btn btn-secondary w-full flex items-center justify-center"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Template
                  </button>
                ) : (
                  <button
                    onClick={() => handlePurchase(template)}
                    className="btn btn-primary w-full flex items-center justify-center"
                  >
                    <Lock className="h-4 w-4 mr-2" />
                    Purchase {template.price}
                  </button>
                )
              ) : (
                <button
                  onClick={() => handleFreeDownload(template)}
                  className="btn btn-secondary w-full flex items-center justify-center"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Free Download
                </button>
              )}
            </div>

            {/* Preview Link */}
            <div className="mt-2">
              <button className="w-full text-primary-500 hover:text-primary-600 text-sm font-medium flex items-center justify-center">
                <ExternalLink className="h-3 w-3 mr-1" />
                View Live Demo
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <Code className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
          <p className="text-gray-600">Try adjusting your filter to see more templates.</p>
        </div>
      )}

      {/* Footer Info */}
      <div className="mt-12 bg-blue-50 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <Zap className="h-4 w-4 text-white" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Ready to Build?
            </h3>
            <p className="text-blue-800 mb-4">
              All templates come with comprehensive documentation, setup guides, and community support. 
              Start building your blockchain application today!
            </p>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center text-blue-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Complete documentation
              </div>
              <div className="flex items-center text-blue-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                24/7 community support
              </div>
              <div className="flex items-center text-blue-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Regular updates
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatesPage;