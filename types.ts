
export enum Difficulty {
  Beginner = 'Beginner',
  Intermediate = 'Intermediate',
  Advanced = 'Advanced',
  Master = 'Master',
}

export interface Pose {
  id: string;
  name: string;
  difficulty: Difficulty;
  imageUrl: string;
  createdBy: string;
  description?: string;
}

export interface Flow {
  id:string;
  name: string;
  difficulty: Difficulty;
  imageUrl: string;
  sequence: string[]; // Array of pose names
  createdBy: string;
  description?: string;
}

export interface Session {
  id: string;
  date: string; // ISO string format
  duration: number; // in minutes
  practicedPoses: string[]; // Array of pose IDs
  practicedFlows: string[]; // Array of flow IDs
  notes?: string;
}
