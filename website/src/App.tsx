
import { useEffect, useState } from "react";
import ProfilePage from "./pages/ProfilePage";
import { profiles } from "./data/lectii/profiles";
import Home from "./pages/Home";
import LegalPage from "./pages/LegalPage";
import Profiles from "./pages/Profiles";

const getCurrentPath = () => window.location.pathname.replace(/\/+$/, "") || "/";

export default function App() {
  const [path, setPath] = useState(getCurrentPath);

  useEffect(() => {
    const updatePath = () => setPath(getCurrentPath());
    window.addEventListener("popstate", updatePath);
    return () => window.removeEventListener("popstate", updatePath);
  }, []);

  if (path === "/profiles") {
    return <Profiles />;
  }

  if (path === "/privacy") {
    return <LegalPage document="privacy" />;
  }

  if (path === "/terms") {
    return <LegalPage document="terms" />;
  }
  
  const profile = profiles.find((item) => item.href === path);
  return profile ? <ProfilePage profile={profile} /> : <Home />;
}
