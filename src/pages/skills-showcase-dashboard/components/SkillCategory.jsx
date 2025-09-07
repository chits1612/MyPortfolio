import React from 'react';
import Icon from '../../../components/AppIcon';

const SkillCategory = ({ category, isActive, onClick }) => {
  return (
    <button
      onClick={() => onClick(category?.id)}
      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-normal hover:bg-muted ${
        isActive 
          ? 'bg-primary text-primary-foreground shadow-md' 
          : 'bg-card text-card-foreground hover:text-primary'
      }`}
    >
      <Icon 
        name={category?.icon} 
        size={20} 
        className={isActive ? 'text-primary-foreground' : 'text-muted-foreground'} 
      />
      <span className="font-medium">{category?.name}</span>
      <span className={`text-xs px-2 py-1 rounded-full ${
        isActive 
          ? 'bg-primary-foreground/20 text-primary-foreground' 
          : 'bg-muted text-muted-foreground'
      }`}>
        {category?.count}
      </span>
    </button>
  );
};

export default SkillCategory;