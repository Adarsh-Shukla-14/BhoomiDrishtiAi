import React from 'react';

export function ConfidenceMeter({ score = 0, showLabel = true, size = "md" }) {
  const num = Math.min(100, Math.max(0, Math.round(score)));
  
  let colorClass = "confidence-high";
  let textColor = "text-emerald-400";
  if (num < 80) {
    colorClass = "confidence-low";
    textColor = "text-red-400";
  } else if (num < 90) {
    colorClass = "confidence-med";
    textColor = "text-amber-400";
  }

  return (
    <div className="confidence-bar-wrapper">
      <div className={`confidence-bar ${size === 'sm' ? 'h-1.5' : 'h-2'}`}>
        <div 
          className={`confidence-fill ${colorClass}`} 
          style={{ width: `${num}%` }}
        />
      </div>
      {showLabel && (
        <span style={{ fontSize: '0.75rem', fontWeight: 600, minWidth: '42px', textAlign: 'right' }}>
          {num}%
        </span>
      )}
    </div>
  );
}
