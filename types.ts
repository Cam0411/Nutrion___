
export enum GoalType {
  WEIGHT_LOSS = 'WEIGHT_LOSS',
  WEIGHT_GAIN = 'WEIGHT_GAIN',
  MUSCLE_GAIN = 'MUSCLE_GAIN',
  EAT_CLEAN = 'EAT_CLEAN'
}

export enum ActivityLevel {
  SEDENTARY = 'SEDENTARY',
  LIGHTLY_ACTIVE = 'LIGHTLY_ACTIVE',
  MODERATELY_ACTIVE = 'MODERATELY_ACTIVE',
  VERY_ACTIVE = 'VERY_ACTIVE'
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  type: string;
  description: string;
}

export interface Expert {
  id: string;
  name: string;
  specialty: GoalType;
  avatar: string;
  description: string;
}

export interface HealthProfile {
  fullName: string;
  phone: string;
  email: string;
  dob: string;
  gender: string;
  job: string;
  province: string;
  ward: string;
  address: string;
  initialWeight?: number;
  goalWeight?: number;
}

export interface Booking {
  id: string;
  expertId: string;
  expertName: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed';
}

export interface UserProfile {
  phone: string;
  name: string;
  dob: string;
  age: number;
  gender: 'male' | 'female';
  weight: number;
  height: number;
  goal: GoalType;
  activityLevel: ActivityLevel;
  detailedProfile?: HealthProfile;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  type: 'success' | 'info' | 'warning';
}
