import { useCallback, useState } from "react";
import { MeTile } from "./components/MeTile";
import { BottomNav } from "./components/BottomNav";
import { AboutPage } from "./components/AboutPage";
import { BackgroundMusic } from "./components/BackgroundMusic";
import { home, profile } from "./content/profile";
import "./styles/home.css";
import "./styles/about.css";

export function App() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const closeAbout = useCallback(() => setAboutOpen(false), []);

  return (
    <>
      <main className="home">
        <h1 className="visually-hidden">
          {profile.name}, also known as {profile.alias}
        </h1>
        <p className="home-greeting">{home.greeting}</p>
        <div className="home-tiles">
          <MeTile onOpen={() => setAboutOpen(true)} />
        </div>
        <p className="home-bio">{home.bio}</p>
      </main>
      <BottomNav />
      <AboutPage open={aboutOpen} onClose={closeAbout} />
      <BackgroundMusic />
    </>
  );
}
