import React from 'react';
import Icon from '../../../components/AppIcon';

const TimelineNode = ({ isActive, isCompleted, position }) => {
  return (
    <div className={`absolute ${position === 'left' ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'} 
      w-4 h-4 rounded-full border-4 transition-all duration-300 z-10
      ${isActive ? 'bg-primary border-primary scale-125' : 
        isCompleted ? 'bg-success border-success' : 'bg-background border-border'}`}>
      {isCompleted && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon name="Check" size={8} color="white" />
        </div>
      )}
    </div>
  );
};

export default TimelineNode;