'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ExamAttempt, StudyProgress } from '@/types/tokutei';

const STORAGE_KEY = 'tokutei-kikai-study-progress-v1';

const DEFAULT_PROGRESS: StudyProgress = {
  completedLessons: [],
  masteredVocab: [],
  completedKyt: [],
  examHistory: [],
};

function sanitizeProgress(raw: unknown): StudyProgress {
  if (!raw || typeof raw !== 'object') {
    return DEFAULT_PROGRESS;
  }
  const obj = raw as Partial<StudyProgress>;
  return {
    completedLessons: Array.isArray(obj.completedLessons)
      ? obj.completedLessons.filter((item): item is string => typeof item === 'string')
      : [],
    masteredVocab: Array.isArray(obj.masteredVocab)
      ? obj.masteredVocab.filter((item): item is string => typeof item === 'string')
      : [],
    completedKyt: Array.isArray(obj.completedKyt)
      ? obj.completedKyt.filter((item): item is string => typeof item === 'string')
      : [],
    examHistory: Array.isArray(obj.examHistory) ? obj.examHistory : [],
  };
}

function readStoredProgress(): StudyProgress {
  if (typeof window === 'undefined') {
    return DEFAULT_PROGRESS;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return sanitizeProgress(JSON.parse(raw));
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function writeStoredProgress(next: StudyProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota or private-browsing storage errors.
  }
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StudyProgress>(DEFAULT_PROGRESS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setProgress(readStoredProgress());
    setIsLoaded(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setProgress(readStoredProgress());
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const updateProgress = useCallback(
    (updater: (prev: StudyProgress) => StudyProgress) => {
      setProgress((prev) => {
        const next = updater(prev);
        writeStoredProgress(next);
        return next;
      });
    },
    []
  );

  const markLessonComplete = useCallback(
    (lessonId: string) => {
      updateProgress((prev) => {
        if (prev.completedLessons.includes(lessonId)) return prev;
        return {
          ...prev,
          completedLessons: [...prev.completedLessons, lessonId],
        };
      });
    },
    [updateProgress]
  );

  const toggleLessonComplete = useCallback(
    (lessonId: string) => {
      updateProgress((prev) => {
        const exists = prev.completedLessons.includes(lessonId);
        return {
          ...prev,
          completedLessons: exists
            ? prev.completedLessons.filter((id) => id !== lessonId)
            : [...prev.completedLessons, lessonId],
        };
      });
    },
    [updateProgress]
  );

  const toggleMasteredVocab = useCallback(
    (vocabId: string) => {
      updateProgress((prev) => {
        const exists = prev.masteredVocab.includes(vocabId);
        return {
          ...prev,
          masteredVocab: exists
            ? prev.masteredVocab.filter((id) => id !== vocabId)
            : [...prev.masteredVocab, vocabId],
        };
      });
    },
    [updateProgress]
  );

  const markKytComplete = useCallback(
    (scenarioId: string) => {
      updateProgress((prev) => {
        if (prev.completedKyt.includes(scenarioId)) return prev;
        return {
          ...prev,
          completedKyt: [...prev.completedKyt, scenarioId],
        };
      });
    },
    [updateProgress]
  );

  const recordExamAttempt = useCallback(
    (attempt: Omit<ExamAttempt, 'id' | 'date'> & { id?: string; date?: string }) => {
      const fullAttempt: ExamAttempt = {
        ...attempt,
        id: attempt.id ?? `exam-${Date.now()}`,
        date: attempt.date ?? new Date().toISOString(),
      };
      updateProgress((prev) => ({
        ...prev,
        examHistory: [fullAttempt, ...prev.examHistory].slice(0, 50),
      }));
      return fullAttempt;
    },
    [updateProgress]
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors.
      }
    }
  }, []);

  return {
    progress,
    isLoaded,
    markLessonComplete,
    toggleLessonComplete,
    toggleMasteredVocab,
    markKytComplete,
    recordExamAttempt,
    resetProgress,
  };
}
