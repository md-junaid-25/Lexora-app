import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { fetchWords, createWordRequest, updateWordRequest, reviewWordRequest, deleteWordRequest } from '../api/words.js';
import { useAuth } from './AuthContext.jsx';

const WordsContext = createContext(null);

export function WordsProvider({ children }) {
  const { user } = useAuth();
  const [words, setWords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setWords([]);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    fetchWords()
      .then(setWords)
      .finally(() => setIsLoading(false));
  }, [user]);

  const createWord = useCallback(async (data) => {
    const created = await createWordRequest(data);
    setWords((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateWord = useCallback(async (id, data) => {
    const updated = await updateWordRequest(id, data);
    setWords((prev) => prev.map((w) => (w.id === id ? updated : w)));
    return updated;
  }, []);

  const reviewWord = useCallback(async (id, result) => {
    const updated = await reviewWordRequest(id, result);
    setWords((prev) => prev.map((w) => (w.id === id ? updated : w)));
    return updated;
  }, []);

  const deleteWord = useCallback(async (id) => {
    await deleteWordRequest(id);
    setWords((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const value = { words, isLoading, createWord, updateWord, reviewWord, deleteWord };

  return <WordsContext.Provider value={value}>{children}</WordsContext.Provider>;
}

export function useWords() {
  const context = useContext(WordsContext);
  if (!context) throw new Error('useWords must be used within a WordsProvider');
  return context;
}
