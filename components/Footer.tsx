import { ARTIST_PROFILE } from "@/data/artist";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg py-8 text-xs text-muted">
      <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-3 px-6 sm:flex-row sm:items-center md:px-12">
        <p>© 2026 Mathewos Atelier. All rights reserved.</p>
        <p>Designed and Developed by {ARTIST_PROFILE.credit}</p>
      </div>
    </footer>
  );
}
