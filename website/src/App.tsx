
import { useEffect, useState } from "react";
import ProfilePage from "./pages/Programa/ProfilePage";
import { profiles } from "./data/lectii/profiles";
import Home from "./pages/Home";
import Profiles from "./pages/Profiles";

export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  if (hash === "#profiles") {
    return <Profiles />;
  }

  const profile = profiles.find((item) => item.href === hash);
  return profile ? <ProfilePage profile={profile} /> : <Home />;
}
