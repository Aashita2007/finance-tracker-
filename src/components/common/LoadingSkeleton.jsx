import React from 'react';

const LoadingSkeleton = ({ count = 3, height = "h-16", className = "" }) => {
  return (
    <div className="flex flex-col gap-3 w-full animate-pulse">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`w-full bg-[#202B36] border border-[#6C7A89]/20 rounded-xl ${height} ${className}`}
        />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
