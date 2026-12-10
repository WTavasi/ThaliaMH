import { useId, useState } from 'react';

export default function StoryCard({ title, summary, details }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();

  return (
    <article className="card story">
      <h3>{title}</h3>
      <p>{summary}</p>
      <div id={detailsId} hidden={!expanded}>
        {details.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <button
        type="button"
        className="link-button"
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={() => setExpanded((v) => !v)}
      >
        {expanded ? 'Show less' : 'Read more'}
      </button>
    </article>
  );
}
