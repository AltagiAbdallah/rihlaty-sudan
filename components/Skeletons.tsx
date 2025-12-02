import React from 'react';

// Trip Card Skeleton for Trips page
export const TripCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col md:flex-row animate-pulse">
      {/* Image Skeleton */}
      <div className="md:w-1/4 bg-gray-200 min-h-[200px] md:min-h-[250px]"></div>
      
      {/* Content Skeleton */}
      <div className="flex-1 p-6 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="h-6 bg-gray-200 rounded w-1/3"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
          <div className="h-8 w-20 bg-gray-200 rounded-lg"></div>
        </div>
        
        {/* Route Info */}
        <div className="flex items-center justify-between py-4">
          <div className="space-y-2 w-1/3">
            <div className="h-6 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
          <div className="h-1 w-12 bg-gray-200"></div>
          <div className="space-y-2 w-1/3 text-left">
            <div className="h-6 bg-gray-200 rounded w-3/4 mr-auto"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mr-auto"></div>
          </div>
        </div>
        
        {/* Features */}
        <div className="flex gap-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-8 w-20 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
        
        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="h-8 w-32 bg-gray-200 rounded"></div>
          <div className="h-10 w-32 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};

// Booking Card Skeleton for MyTrips page
export const BookingCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-pulse">
      <div className="p-6 space-y-4">
        {/* Status Badge */}
        <div className="flex items-center justify-between">
          <div className="h-6 w-24 bg-gray-200 rounded-full"></div>
          <div className="h-4 w-20 bg-gray-200 rounded"></div>
        </div>
        
        {/* Route */}
        <div className="flex items-center gap-4 py-3">
          <div className="space-y-2 flex-1">
            <div className="h-7 bg-gray-200 rounded w-2/3"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
          <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
          <div className="space-y-2 flex-1">
            <div className="h-7 bg-gray-200 rounded w-2/3"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
        
        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-4 py-4 border-t border-b">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-5 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
        
        {/* Actions */}
        <div className="flex gap-3">
          <div className="h-10 flex-1 bg-gray-200 rounded-xl"></div>
          <div className="h-10 flex-1 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};

// Profile Info Card Skeleton
export const ProfileCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 animate-pulse">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
        <div className="flex-1 space-y-2">
          <div className="h-5 bg-gray-200 rounded w-1/3"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
      <div className="space-y-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex items-center gap-3 py-2">
            <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-5 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Generic Loading Skeleton
export const LoadingSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-48 animate-pulse">
          <div className="space-y-4">
            <div className="h-6 bg-gray-200 rounded w-1/3"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="flex gap-3 mt-6">
              <div className="h-10 w-24 bg-gray-200 rounded"></div>
              <div className="h-10 w-24 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
