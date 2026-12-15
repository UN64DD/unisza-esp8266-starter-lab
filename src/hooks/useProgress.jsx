import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import {
  getProgress,
  markModuleComplete as mc,
  setModuleQuizScore as mq,
  toggleProjectStep as tps,
  markProjectComplete as mpc,
  setSetupStep as ss,
  setAssessmentResult as sar,
  resetProgress as rp,
  setLastVisited as slv,
} from '../utils/progress';

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => getProgress());

  const refresh = useCallback(() => setProgress(getProgress()), []);

  const markModuleComplete = useCallback((id, v) => { mc(id, v); refresh(); }, [refresh]);
  const setModuleQuizScore = useCallback((id, score, total) => { mq(id, score, total); refresh(); }, [refresh]);
  const toggleProjectStep = useCallback((pid, step, v) => { tps(pid, step, v); refresh(); }, [refresh]);
  const markProjectComplete = useCallback((id, v) => { mpc(id, v); refresh(); }, [refresh]);
  const setSetupStep = useCallback((id, v) => { ss(id, v); refresh(); }, [refresh]);
  const setAssessmentResult = useCallback((score, total) => { sar(score, total); refresh(); }, [refresh]);
  const resetProgress = useCallback(() => { rp(); refresh(); }, [refresh]);
  const setLastVisited = useCallback((path) => { slv(path); refresh(); }, [refresh]);

  const api = useMemo(() => ({
    progress,
    markModuleComplete,
    setModuleQuizScore,
    toggleProjectStep,
    markProjectComplete,
    setSetupStep,
    setAssessmentResult,
    resetProgress,
    setLastVisited,
  }), [progress, markModuleComplete, setModuleQuizScore, toggleProjectStep, markProjectComplete, setSetupStep, setAssessmentResult, resetProgress, setLastVisited]);

  return <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
