import React, { useState } from 'react';
import Icon from './AppIcon';

const TechLogo = ({ name, logoUrl, fallbackIcon, size = "w-8 h-8", showName = false }) => {
  const [imageError, setImageError] = React.useState(false);

  if (imageError || !logoUrl) {
    return (
      <div className={`${size} flex items-center justify-center`}>
        <Icon name={fallbackIcon} size={32} className="text-primary" />
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <div className={`${size} flex items-center justify-center overflow-hidden`}>
        <img
          src={logoUrl}
          alt={`${name} logo`}
          className="w-full h-full object-contain"
          onError={() => setImageError(true)}
          loading="lazy"
        />
      </div>
      {showName && (
        <span className="text-sm font-medium text-card-foreground">{name}</span>
      )}
    </div>
  );
};

export default TechLogo;