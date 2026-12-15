const KEY = 'esp8266-starter-lab:v1';

const DEFAULT = {
  modules: {},      // moduleId -> { completed: bool, quizScore: number|null, quizTotal: number|null }
  projects: {},     // projectId -> { completed: bool, checklist: { [step]: bool } }
  setup: {},        // stepId -> bool
  assessment: { completed: false, score: null, total: null },
  lastVisited: null,
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT,
      ...parsed,
      modules: { ...DEFAULT.modules, ...(parsed.modules || {}) },
      projects: { ...DEFAULT.projects, ...(parsed.projects || {}) },
      setup: { ...DEFAULT.setup, ...(parsed.setup || {}) },
      assessment: { ...DEFAULT.assessment, ...(parsed.assessment || {}) },
    };
  } catch {
    return { ...DEFAULT };
  }
}

function save(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function getProgress() {
  return load();
}

export function setLastVisited(path) {
  const s = load();
  s.lastVisited = path;
  save(s);
  return s;
}

export function markModuleComplete(moduleId, complete = true) {
  const s = load();
  const prev = s.modules[moduleId] || {};
  s.modules[moduleId] = { ...prev, completed: complete };
  save(s);
  return s;
}

export function setModuleQuizScore(moduleId, score, total) {
  const s = load();
  const prev = s.modules[moduleId] || {};
  s.modules[moduleId] = { ...prev, quizScore: score, quizTotal: total };
  save(s);
  return s;
}

export function toggleProjectStep(projectId, step, value) {
  const s = load();
  const prev = s.projects[projectId] || { completed: false, checklist: {} };
  const checklist = { ...(prev.checklist || {}), [step]: value };
  s.projects[projectId] = { ...prev, checklist };
  save(s);
  return s;
}

export function markProjectComplete(projectId, complete = true) {
  const s = load();
  const prev = s.projects[projectId] || { completed: false, checklist: {} };
  s.projects[projectId] = { ...prev, completed: complete };
  save(s);
  return s;
}

export function setSetupStep(stepId, value) {
  const s = load();
  s.setup = { ...s.setup, [stepId]: value };
  save(s);
  return s;
}

export function setAssessmentResult(score, total) {
  const s = load();
  s.assessment = { completed: true, score, total };
  save(s);
  return s;
}

export function resetProgress() {
  save({ ...DEFAULT });
  return { ...DEFAULT };
}

export function countCompletedModules(progress) {
  return Object.values(progress.modules).filter((m) => m && m.completed).length;
}

export function countCompletedProjects(progress) {
  return Object.values(progress.projects).filter((p) => p && p.completed).length;
}

export function overallPercent(progress, totalModules = 7, totalProjects = 9) {
  const done = countCompletedModules(progress) + countCompletedProjects(progress);
  const total = totalModules + totalProjects;
  return Math.round((done / total) * 100);
}
