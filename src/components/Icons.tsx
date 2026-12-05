import type { ReactNode } from "react";

export type FeatureIconName =
  | "glass"
  | "dashboard"
  | "palette"
  | "motion"
  | "bolt"
  | "shield";

type Props = {
  name: FeatureIconName;
};

const paths: Record<FeatureIconName, ReactNode> = {
  glass: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M8 14c1.4-1.6 2.8-1.6 4 0s2.6 1.6 4 0" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3.5" y="4" width="6" height="16" rx="2" />
      <rect x="12.5" y="4" width="8" height="7" rx="2" />
      <rect x="12.5" y="14" width="8" height="6" rx="2" />
    </>
  ),
  palette: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="9" cy="9.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15" cy="9.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  motion: (
    <>
      <path d="M3 15c3-6 6-6 9 0s6 6 9 0" />
      <path d="M3 8h6" />
      <path d="M3 19h4" opacity="0.55" />
    </>
  ),
  bolt: (
    <path d="M13.5 3 5 13.5h5.5L10 21l8.5-10.5H13z" />
  ),
  shield: (
    <>
      <path d="M12 3.5 5 6.5v5c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9v-5z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </>
  ),
};

export function FeatureIcon({ name }: Props) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
