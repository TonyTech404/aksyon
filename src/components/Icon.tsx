import React from 'react';
import {
  AlertTriangle,
  Construction,
  Footprints,
  LightbulbOff,
  Signpost,
  Trash2,
  Trees,
  Waves,
} from 'lucide-react';
import type { CategoryId } from '../lib/types';

interface CategoryIconProps {
  id: CategoryId;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ id, className = 'w-4 h-4' }) => {
  switch (id) {
    case 'garbage':
      return <Trash2 className={className} />;
    case 'pothole':
      return <Construction className={className} />;
    case 'streetlight':
      return <LightbulbOff className={className} />;
    case 'drainage':
      return <Waves className={className} />;
    case 'dumping':
      return <AlertTriangle className={className} />;
    case 'signage':
      return <Signpost className={className} />;
    case 'sidewalk':
      return <Footprints className={className} />;
    case 'other':
    default:
      return <Trees className={className} />;
  }
};
