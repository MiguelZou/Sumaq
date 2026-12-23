import type { Profile } from './types';
import { useAppStore } from './store';

export function useActiveProfile(): Profile | null {
  const activeProfileId = useAppStore((s) => s.activeProfileId);
  const profiles = useAppStore((s) => s.profiles);
  if (!activeProfileId) return null;
  return profiles.find((p) => p.id === activeProfileId) ?? null;
}
