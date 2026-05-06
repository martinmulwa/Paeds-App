export interface Question {
  id: number;
  module: string;
  type: 'recall' | 'critical';
  text: string;
  options: string[];
  correct: number;
  explanation: string;
  tip: string;
  memory?: string;
}
