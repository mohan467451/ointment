
import React from 'react';
import { Review, Sentiment } from '../types';

interface ReviewListProps {
  reviews: Review[];
}

const ReviewList: React.FC<ReviewListProps> = ({ reviews }) => {
  if (reviews.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-dashed border-slate-300 p-12 text-center">
        <p className="text-slate-500">No reviews yet. Be the first to share your experience!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div key={review.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden group hover:border-indigo-300 transition-colors">
          <div className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 leading-tight">{review.productName}</h3>
                <p className="text-sm text-slate-500">by {review.customerName} • {new Date(review.timestamp).toLocaleDateString()}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className={`text-sm ${review.userRating >= star ? 'text-yellow-400' : 'text-slate-200'}`}>★</span>
                  ))}
                </div>
                <div className="flex gap-2">
                   <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    review.aiSentiment === Sentiment.GOOD ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {review.aiSentiment} Sentiment
                  </span>
                   <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-100 text-indigo-700">
                    AI Rating: {review.aiRating}/5
                  </span>
                </div>
              </div>
            </div>
            
            <p className="text-slate-700 text-sm leading-relaxed mb-4 italic">
              "{review.content}"
            </p>

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-1 bg-indigo-50 rounded">
                  <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <p className="text-xs font-medium text-slate-600">
                  <span className="text-indigo-600 font-bold">AI Insight:</span> {review.aiSummary}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
