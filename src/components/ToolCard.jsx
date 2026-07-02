import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ToolCard = ({ title, description, icon: Icon, href, color }) => {
  return (
    <Link to={href}>
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        whileTap={{ scale: 0.98 }}
        className="tool-card h-full"
      >
        <div className={`p-4 rounded-2xl ${color} bg-opacity-10 mb-6 group-hover:scale-110 transition-transform`}>
          <Icon className={`h-8 w-8 ${color.replace('bg-', 'text-')}`} />
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 text-center">{title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center leading-relaxed">
          {description}
        </p>
      </motion.div>
    </Link>
  );
};

export default ToolCard;
