export interface LightingOption {
  value: string;
  label: string;
}

export interface BackgroundColorOption {
  value: string;
  label: string;
  color: string; // hex code for display
}

export type BackgroundInput = {
  type: 'color' | 'image';
  value: string;
};

// fix: Add the missing 'Critique' type definition.
export interface Critique {
  strengths?: string[];
  issues?: string[];
  suggested_edits?: string[];
}
