import { useState } from "react";
import { LevelPage } from "./pages/LevelPage";
import { HomePage } from "./pages/HomePage";
import { TrophyPage } from "./pages/TrophyPage";
import type { PageView } from "./types/game";

function App() {
  const [page, setPage] = useState<PageView>("home");
  const [finalStars, setFinalStars] = useState(0);
  const [finalTotalStars, setFinalTotalStars] = useState(0);

  if (page === "home") {
    return <HomePage onStart={() => setPage("level")} />;
  }

  if (page === "level") {
    return (
      <LevelPage
        onComplete={(stars, totalStars) => {
          setFinalStars(stars);
          setFinalTotalStars(totalStars);
          setPage("trophy");
        }}
      />
    );
  }

  return <TrophyPage stars={finalStars} totalStars={finalTotalStars} onRestart={() => setPage("home")} />;
}

export default App;
