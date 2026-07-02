import React from "react";
import "./App.css";
import Header from "./components/Header";
import SongList from "./components/SongList";
import HonorableMentions from "./components/HonorableMentions";
import Legacy from "./components/Legacy";
import { songs, honorableMentions } from "./data";

function App() {
  return (
    <div className="mj-app">
      <Header />

      <div className="mj-section-label">
        <span>The Countdown</span>
      </div>
      <SongList songs={songs} />

      <HonorableMentions songs={honorableMentions} />

      <Legacy />

      <div className="mj-footer-line">Long Live The King of Pop</div>
    </div>
  );
}

export default App;