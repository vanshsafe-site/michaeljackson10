import React from "react";
import SongCard from "./SongCard";

function SongList({ songs }) {
  return (
    <section className="mj-song-list">
      {songs.map((song) => (
        <SongCard key={song.rank} song={song} />
      ))}
    </section>
  );
}

export default SongList;