
import React, { useState, useMemo } from 'react';
import { analyzeReview } from '../services/geminiService';
import { Review } from '../types';

interface ReviewFormProps {
  onReviewAdded: (review: Review) => void;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ onReviewAdded }) => {
  const [productName, setProductName] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [content, setContent] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const wordCount = useMemo(() => {
    return content.trim().split(/\s+/).filter(word => word.length > 0).length;
  }, [content]);

  const isOverLimit = wordCount > 250;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isOverLimit || content.length === 0 || !productName || !customerName) return;

    setIsSubmitting(true);
    try {
      const analysis = await analyzeReview(productName, content);
      
      const newReview: Review = {
        id: crypto.randomUUID(),
        productName,
        customerName,
        content,
        userRating,
        aiSentiment: analysis.sentiment,
        aiRating: analysis.rating,
        aiSummary: analysis.summary,
        timestamp: Date.now(),
      };

      onReviewAdded(newReview);
      // Reset form
      setProductName('');
      setCustomerName('');
      setContent('');
      setUserRating(5);
    } catch (error) {
      alert("Error analyzing review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
      <h2 className="text-xl font-bold text-slate-800 mb-2">Write a Review</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Product Name</label>
          <input
            type="text"
            required
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            placeholder="e.g. UltraPhone X"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            placeholder="e.g. John Doe"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Star Rating</label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setUserRating(star)}
              className={`text-2xl transition-colors ${userRating >= star ? 'text-yellow-400' : 'text-slate-300'}`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-end mb-1">
          <label className="block text-sm font-medium text-slate-700">Review Content</label>
          <span className={`text-xs font-medium ${isOverLimit ? 'text-red-500' : 'text-slate-400'}`}>
            {wordCount} / 250 words
          </span>
        </div>
        <textarea
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
          className={`w-full px-4 py-2 rounded-lg border ${isOverLimit ? 'border-red-500 bg-red-50' : 'border-slate-300'} focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none`}
          placeholder="Share your experience..."
        />
        {isOverLimit && <p className="text-red-500 text-xs mt-1">Review must be below 250 words.</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting || isOverLimit}
        className={`w-full py-3 rounded-lg font-semibold text-white transition-all flex items-center justify-center gap-2 ${
          isSubmitting || isOverLimit ? 'bg-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]'
        }`}
      >
        {isSubmitting ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            AI Analyzing...
          </>
        ) : 'Submit Review'}
      </button>
    </form>
  );
};

export default ReviewForm;
