'use client';
import { createContext, useContext, type ReactNode } from 'react';

/** Build-time facts about /public: which asset slots have files, and the music track if present. */
export interface Env {
  slots: string[];
  music?: string;
}

export const EnvContext = createContext<Env>({ slots: [] });
export const useEnv = () => useContext(EnvContext);

/**
 * A named asset slot (DESIGN.md §9, ASSETS.md). Renders /assets/generated/{scene}/{name}.webp when the file exists,
 * otherwise its drawn placeholder. Swapping art never needs a component edit.
 */
export function Slot({ id, className, eager, children }: { id: string; className?: string; eager?: boolean; children: ReactNode }) {
  const { slots } = useEnv();
  if (!slots.includes(id)) return <>{children}</>;
  return (
    <img
      className={className}
      src={`/assets/generated/${id.replace('.', '/')}.webp`}
      alt=""
      decoding="async"
      loading={eager ? 'eager' : 'lazy'}
      draggable={false}
    />
  );
}
