export type Role = 'user' | 'ai';

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: Date;
  type?: 'text' | 'image';
}

export enum AnalysisStyle {
  FREUD = '弗洛伊德式 (潜意识欲望)',
  JUNG = '荣格式 (集体潜意识/原型)',
  ZHOU_GONG = '周公解梦 (传统吉凶)',
  SCIENTIFIC = '神经科学 (记忆整合)',
  SPIRITUAL = '身心灵 (宇宙讯息)',
}

export enum ChatState {
  IDLE = 'idle', // Initial state
  WAITING_FOR_DREAM = 'waiting_for_dream',
  WAITING_FOR_STYLE = 'waiting_for_style',
  ANALYZING = 'analyzing',
}

export interface UserState {
  currentDream: string | null;
  selectedStyle: AnalysisStyle | null;
  chatState: ChatState;
}