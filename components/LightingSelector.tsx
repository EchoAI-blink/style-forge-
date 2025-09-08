
import React from 'react';
import { LIGHTING_OPTIONS } from '../constants';
import type { LightingOption } from '../types';

interface LightingSelectorProps {
  selectedLighting: LightingOption;
  onLightingChange: (value: string) => void;
}

const LightingSelector: React.FC<LightingSelectorProps> = ({ selectedLighting, onLightingChange }) => {
  return (
    <div className="w-full">
      <label htmlFor="lighting-select" className="block text-sm font-medium text-gray-400 mb-2">
        Choose Lighting
      </label>
      <select
        id="lighting-select"
        value={selectedLighting.value}
        onChange={(e) => onLightingChange(e.target.value)}
        className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
      >
        {LIGHTING_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LightingSelector;
