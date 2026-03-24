export interface Question {
  id: number;
  category: string;
  question: string;
  a: string;
  b: string;
  seed: { a: number; b: number };
  votes: { a: number; b: number };
}
