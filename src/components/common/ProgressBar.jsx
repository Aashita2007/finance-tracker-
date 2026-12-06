import React from 'react';

const ProgressBar = ({ progress = 0, color = 'bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89]', height = 'h-2.5', className = '' }) => {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className={`w-full bg-[#161E26] border border-[#6C7A89]/25 rounded-full overflow-hidden ${height} ${className}`}>
      <div
        className={`${color} h-full rounded-full transition-all duration-500 ease-out`}
        style={{ width: `${clampedProgress}%` }}
      />
    </div>
  );
};

export default ProgressBar;
