import React from "react";

function HonorableMentions({ songs }) {
  return (
    <section>
      <div className="mj-section-label">
        <span>Honorable Mentions</span>
      </div>
      <div className="mj-mentions">
        {songs.map((title) => (
          <span key={title}>{title}</span>
        ))}
      </div>
    </section>
  );
}

export default HonorableMentions;