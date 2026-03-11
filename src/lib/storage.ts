const STORAGE_KEY = "md-resume-content";

let debounceTimer: ReturnType<typeof setTimeout> | null = null;

export function saveResume(content: string): void {
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    try {
      localStorage.setItem(STORAGE_KEY, content);
    } catch {
      // localStorage full or unavailable — silently ignore
    }
  }, 500);
}

export function loadResume(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function clearResume(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
