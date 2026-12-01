"use client";

import { useEffect } from "react";

export function ArchiveSectionRedirect({
  destination,
  sections,
}: {
  destination: string;
  sections: readonly string[];
}) {
  useEffect(() => {
    function followArchivedSection() {
      const fragment = window.location.hash;
      if (sections.includes(fragment.slice(1))) {
        window.location.replace(destination + fragment);
      }
    }

    followArchivedSection();
    window.addEventListener("hashchange", followArchivedSection);
    return () => window.removeEventListener("hashchange", followArchivedSection);
  }, [destination, sections]);

  return null;
}
