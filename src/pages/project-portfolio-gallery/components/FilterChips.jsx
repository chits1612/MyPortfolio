import React from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/ui/Button';

const FilterChips = ({ filters, activeFilter, onFilterChange, projectCounts }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {filters?.map((filter) => {
        const isActive = activeFilter === filter?.value;
        const count = projectCounts?.[filter?.value] || 0;
        
        return (
          <motion.div
            key={filter?.value}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              variant={isActive ? "default" : "outline"}
              size="sm"
              onClick={() => onFilterChange(filter?.value)}
              className={`relative transition-all duration-normal ${
                isActive ? 'shadow-md' : 'hover:shadow-sm'
              }`}
            >
              <span className="flex items-center space-x-2">
                <span>{filter?.label}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                  isActive 
                    ? 'bg-primary-foreground/20 text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {count}
                </span>
              </span>
              
              {/* Active indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-primary/10 rounded-md -z-10"
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </Button>
          </motion.div>
        );
      })}
    </div>
  );
};

export default FilterChips;