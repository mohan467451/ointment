
import React, { useState, useEffect } from 'react';
import ReviewForm from './components/ReviewForm';
import ReviewList from './components/ReviewList';
import Dashboard from './components/Dashboard';
import { Review } from './types';

const App: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [activeTab, setActiveTab] = useState<'feed' | 'dashboard'>('feed');

  // Load sample reviews on first mount if none exist
  useEffect(() => {
    const saved = localStorage.getItem('pulse_reviews');
    if (saved) {
      setReviews(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('pulse_reviews', JSON.stringify(reviews));
  }, [reviews]);

  const handleAddReview = (review: Review) => {
    setReviews(prev => [review, ...prev]);
    // Optionally switch to feed after adding
    setActiveTab('feed');
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                ReviewPulse AI
              </h1>
            </div>
            <nav className="flex gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                onClick={() => setActiveTab('feed')}
                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-all ${
                  activeTab === 'feed' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Review Feed
              </button>
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-all ${
                  activeTab === 'dashboard' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Analytics
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Review Submission */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <div className="mb-6">
                <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Insightful Feedback</h2>
                <p className="text-slate-500">Every review is analyzed by our advanced AI to ensure quality and authentic sentiment tracking.</p>
              </div>
              <ReviewForm onReviewAdded={handleAddReview} />
            </div>
          </div>

          {/* Right Column - Reviews or Dashboard */}
          <div className="lg:col-span-7">
            {activeTab === 'feed' ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900">Latest Reviews</h2>
                  <span className="text-sm text-slate-500">{reviews.length} entries</span>
                </div>
                <ReviewList reviews={reviews} />
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900">Market Performance</h2>
                  <button 
                    onClick={() => setReviews([])}
                    className="text-xs font-medium text-red-600 hover:underline"
                  >
                    Clear All Data
                  </button>
                </div>
                <Dashboard reviews={reviews} />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Sticky Footer (Visual refinement) */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 lg:hidden">
        <div className="flex gap-4 p-2 bg-slate-900/90 backdrop-blur rounded-full border border-white/10 shadow-xl">
           <button
            onClick={() => setActiveTab('feed')}
            className={`flex items-center gap-2 px-6 py-2 rounded-full transition-all ${
              activeTab === 'feed' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-sm font-semibold">Feed</span>
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-6 py-2 rounded-full transition-all ${
              activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span className="text-sm font-semibold">Stats</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
