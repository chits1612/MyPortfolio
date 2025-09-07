import React from 'react';
import { motion } from 'framer-motion';

const TimelineLine = ({ progress }) => {
  return (
    <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-border">
      <motion.div
        className="w-full bg-primary origin-top"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: progress }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
};

export default TimelineLine;