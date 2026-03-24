import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {Question} from '../data/types';
import questions from '../data/questions';

export type Choice = 'a' | 'b';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function useQuestionFlow() {
  const [category, setCategory] = useState<string | null>('Random');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<Choice | null>(null);
  const [localVotes, setLocalVotes] = useState<
    Record<number, {a: number; b: number}>
  >({});
  const [questionCount, setQuestionCount] = useState(0);
  const [deckVersion, setDeckVersion] = useState(0);

  // Filter questions by category
  const filteredQuestions = useMemo(() => {
    if (!category || category === 'Random') {
      return questions;
    }
    return questions.filter(q => q.category === category);
  }, [category]);

  // Initialize deck with all questions (Random category)
  const deck = useRef<Question[]>(shuffle(questions));

  // Update deck when category changes (but not on initial mount)
  useEffect(() => {
    deck.current = shuffle(filteredQuestions);
    setIndex(0);
    setSelected(null);
    setDeckVersion(prev => prev + 1); // Force current to recalculate
  }, [category]); // Only watch category changes

  const current = useMemo(() => {
    const q = deck.current[index % deck.current.length];
    const v = localVotes[q.id] || {a: 0, b: 0};
    return {...q, votes: v};
  }, [index, localVotes, deckVersion]); // Add deckVersion dependency

  const nextQuestion = useMemo(() => {
    const ni = (index + 1) % deck.current.length;
    return deck.current[ni];
  }, [index]);

  const choose = useCallback(
    (choice: Choice) => {
      if (selected !== null) {
        return;
      }
      setSelected(choice);
      setLocalVotes(prev => {
        const q = deck.current[index % deck.current.length];
        const existing = prev[q.id] || {a: 0, b: 0};
        return {
          ...prev,
          [q.id]: {...existing, [choice]: existing[choice] + 1},
        };
      });
    },
    [selected, index],
  );

  const next = useCallback(() => {
    const ni = index + 1;
    if (ni >= deck.current.length) {
      deck.current = shuffle(filteredQuestions);
      setIndex(0);
    } else {
      setIndex(ni);
    }
    setSelected(null);
    setQuestionCount(c => c + 1);
  }, [index, filteredQuestions]);

  return {
    current,
    nextQuestion,
    index,
    total: deck.current.length,
    selected,
    questionCount,
    choose,
    next,
    setCategory,
  };
}
