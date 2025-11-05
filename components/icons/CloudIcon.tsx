import React from 'react';

const CloudIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 120 78"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="cloud-grad" cx="50%" cy="50%" r="75%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.85" />
      </radialGradient>
      <filter id="cloud-blur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
      </filter>
    </defs>
    <g filter="url(#cloud-blur)">
      <path
        d="M93.1,21.5C87,9.2,74.3,1,59.5,1C41.1,1,26.5,15.6,26.5,34c0,1.9,0.2,3.7,0.5,5.5c-2.8-0.9-5.7-1.4-8.8-1.4 C8.3,38.1,1,47.4,1,58.3s7.3,20.2,18.2,20.2h67.5c14.5,0,26.3-11.8,26.3-26.3C113,36.5,104.7,26.4,93.1,21.5z"
        fill="url(#cloud-grad)"
        transform="translate(0, -1)"
      />
    </g>
    <path
      d="M93.1,21.5C87,9.2,74.3,1,59.5,1C41.1,1,26.5,15.6,26.5,34c0,1.9,0.2,3.7,0.5,5.5c-2.8-0.9-5.7-1.4-8.8-1.4 C8.3,38.1,1,47.4,1,58.3s7.3,20.2,18.2,20.2h67.5c14.5,0,26.3-11.8,26.3-26.3C113,36.5,104.7,26.4,93.1,21.5z"
      fill="url(#cloud-grad)"
      stroke="rgba(255, 255, 255, 0.7)"
      strokeWidth="1.5"
      transform="translate(0, -1)"
    />
    <g transform="translate(18, 15)">
      <ellipse rx="8" ry="11" cx="35" cy="25" fill="#0c103e" />
      <path
        d="M35 19 L 36.5 24 L 41 25.5 L 36.5 27 L 35 32 L 33.5 27 L 29 25.5 L 33.5 24 Z"
        fill="#f0f9ff"
      />
      <circle cx="33" cy="23" r="1.5" fill="white" />
    </g>
    <g transform="translate(18, 15)">
      <ellipse rx="8" ry="11" cx="65" cy="25" fill="#0c103e" />
      <path
        d="M65 19 L 66.5 24 L 71 25.5 L 66.5 27 L 65 32 L 63.5 27 L 59 25.5 L 63.5 24 Z"
        fill="#f0f9ff"
      />
      <circle cx="63" cy="23" r="1.5" fill="white" />
    </g>
  </svg>
);

export default CloudIcon;
