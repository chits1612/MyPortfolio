import React from 'react';
import { motion } from 'framer-motion';

const ProgressIndicator = ({ currentStep, totalSteps }) => {
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-20 hidden lg:block">
      <div className="bg-card rounded-full p-4 elevation-interactive border border-border">
        <div className="relative w-16 h-16">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-muted stroke-current"
              strokeWidth="2"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <motion.path
              className="text-primary stroke-current"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              initial={{ strokeDasharray: "0 100" }}
              animate={{ strokeDasharray: `${progressPercentage} 100` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-semibold text-foreground">
              {currentStep}/{totalSteps}
            </span>
          </div>
        </div>
        <div className="text-center mt-2">
          <p className="text-xs text-muted-foreground">Experience</p>
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;