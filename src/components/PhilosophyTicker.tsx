import React from 'react';

export const PhilosophyTicker: React.FC = () => {
  const slogans = [
    'WHEN THE SEASON ENDS — THE TRAINING BEGINS',
    'PREPARE • EXECUTE • DOMINATE',
    'NO EXCUSES, JUST GET BETTER',
    'THE BEST PLAYERS ARE THE BEST SKATERS',
    'PRO PERFORMANCE PUTS THE PIECES TOGETHER',
    'VISUAL FEEDBACK IS A CRITICAL ELEMENT'
  ];

  return (
    <div className="bg-gradient-to-r from-hockey-dark via-hockey-card to-hockey-dark border-y border-hockey-ice/20 py-3 overflow-hidden shadow-inner">
      <div className="flex space-x-12 animate-marquee whitespace-nowrap">
        {slogans.concat(slogans).map((slogan, idx) => (
          <div key={idx} className="flex items-center space-x-4">
            <span className="text-xs sm:text-sm font-black tracking-widest text-hockey-ice uppercase">
              🏒 {slogan}
            </span>
            <span className="text-slate-600">&bull;</span>
          </div>
        ))}
      </div>
    </div>
  );
};
