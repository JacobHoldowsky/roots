import React, { useEffect, useState } from "react";

/**
 * Shown on the redesign preview only. Explains the placeholder markers and
 * keeps the preview out of search results. Remove before this goes live.
 */
const PreviewBar = () => {
  const [marks, setMarks] = useState(true);

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("hide-drafts", !marks);
  }, [marks]);

  return (
    <aside className="previewbar" aria-label="About this preview">
      <div className="wrap previewbar__in">
        <p>
          <strong>Redesign preview.</strong> Not the live site. Text comes from
          rootsrockland.com; anything outlined and tagged “Placeholder” is new
          and awaits approval.
        </p>
        <label>
          <input type="checkbox" checked={marks} onChange={(e) => setMarks(e.target.checked)} />
          Show placeholder markers
        </label>
      </div>
    </aside>
  );
};

export default PreviewBar;
