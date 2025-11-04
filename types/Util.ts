/* Utility interface for time stamps */
export interface TimeStamped {
  createdAt: string;
  updatedAt: string;
}

/* Used to move between views in questionnaire
Moved into here since used in multiple files */
export type increment = 'decrease' | 'increase';
