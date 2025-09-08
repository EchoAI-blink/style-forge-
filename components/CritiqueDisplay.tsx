import React from 'react';
import type { Critique } from '../types';

interface CritiqueDisplayProps {
  critique: Critique;
  onSelectEdit: (edit: string) => void;
}

const Chip: React.FC<{ text: string; onClick: () => void }> = ({ text, onClick }) => (
  <button
    onClick={onClick}
    className="bg-indigo-600/50 text-indigo-200 text-sm font-medium px-3 py-1 rounded-full hover:bg-indigo-500/50 transition-colors"
  >
    {text}
  </button>
);


const CritiqueDisplay: React.FC<CritiqueDisplayProps> = ({ critique, onSelectEdit }) => {
  return (
    <div className="space-y-6 text-left">
      {critique.strengths?.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-200 mb-2 text-md">Strengths</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-1">
            {critique.strengths.map((item, index) => <li key={`strength-${index}`}>{item}</li>)}
          </ul>
        </div>
      )}
      {critique.issues?.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-200 mb-2 text-md">Issues</h4>
          <ul className="list-disc list-inside text-red-400/80 space-y-1">
            {critique.issues.map((item, index) => <li key={`issue-${index}`}>{item}</li>)}
          </ul>
        </div>
      )}
      {critique.suggested_edits?.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-200 mb-3 text-md">Suggested Edits</h4>
          <div className="flex flex-wrap gap-2">
            {critique.suggested_edits.map((edit, index) => (
              <Chip key={`edit-${index}`} text={edit} onClick={() => onSelectEdit(edit)} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CritiqueDisplay;
