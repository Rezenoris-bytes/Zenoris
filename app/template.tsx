/**
 * Subtle page transition: content settles up 8px. Pure CSS (see .page-in in globals.css) so pages are
 * visible before hydration; it replays because templates remount on navigation.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
