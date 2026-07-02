import React from "react";

function SongCard({ song }) {
  const { rank, title, year, blurb, highlights } = song;

  return (
    <article className="mj-song-card">
      <div className="mj-rank">{String(rank).padStart(2, "0")}</div>
      <div className="mj-song-body">
        <h3>{title}</h3>
        <div className="mj-year">{year}</div>
        <p className="mj-blurb">{blurb}</p>
        <ul className="mj-highlights">
          {highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default SongCard;