// User types
export interface User {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  createdAt: Date;
  notificationsEnabled: boolean;
  notificationTime?: string; // Format: "HH:mm" (e.g., "20:00")
}

// Challenge types
export type ChallengeStatus = 'active' | 'completed' | 'archived';
export type ChallengeType = 'solo' | 'group';

export interface Challenge {
  id: string;
  title: string;
  description: string;
  createdBy: string;
  createdAt: Date;
  startDate?: Date;
  endDate?: Date;
  status: ChallengeStatus;
  type: ChallengeType;
  inviteCode?: string;
  prize?: string;
}

// Participant types
export interface Participant {
  userId: string;
  joinedAt: Date;
  notificationsEnabled: boolean;
}

// Goal types
export type GoalFrequency = 'daily' | 'weekly' | 'one-time';

export interface Goal {
  id: string;
  challengeId: string;
  title: string;
  description: string;
  targetValue: number;
  unit: string; // e.g., "km", "sessions", "pages", "lbs"
  frequency: GoalFrequency;
  dueDate?: Date;
  calendarEventId?: string;
  createdAt: Date;
}

// Progress types
export interface Progress {
  id: string;
  challengeId: string;
  goalId: string;
  userId: string;
  value: number;
  note?: string;
  loggedAt: Date;
}

// Prize types
export interface Prize {
  id: string;
  challengeId: string;
  description: string;
  setBy: string;
  value?: string;
  createdAt: Date;
}

// Aggregate types for UI
export interface GoalProgress {
  goal: Goal;
  totalProgress: number;
  progressPercentage: number;
  lastLoggedDate?: Date;
  streak: number;
}

export interface ParticipantProgress {
  participant: User;
  totalProgress: number;
  progressPercentage: number;
  lastLoggedDate?: Date;
  loggedToday: boolean;
}

export interface ChallengeWithProgress {
  challenge: Challenge;
  goals: GoalProgress[];
  overallProgress: number;
}

// Notification types
export interface NotificationSettings {
  enabled: boolean;
  dailyReminder: boolean;
  milestones: boolean;
  groupActivity: boolean;
  reminderTime: string; // Format: "HH:mm"
}

// Form types
export interface CreateChallengeForm {
  title: string;
  description: string;
  type: ChallengeType;
  startDate?: string;
  endDate?: string;
  prize?: string;
}

export interface CreateGoalForm {
  title: string;
  description: string;
  targetValue: number;
  unit: string;
  frequency: GoalFrequency;
  dueDate?: string;
  syncToCalendar?: boolean;
}

export interface LogProgressForm {
  goalId: string;
  value: number;
  note?: string;
}

// Made with Bob
