
import { useEffect, useState } from "react";
import ProfilePage from "./pages/ProfilePage";
import { profiles } from "./data/lectii/profiles";
import Home from "./pages/Home";
import LegalPage from "./pages/LegalPage";
import NotFound from "./pages/NotFound";
import Profiles from "./pages/Profiles";
import Developer from "./pages/Developer";
import ProjectPage from "./pages/ProjectPage";
import Contribute from "./pages/Contribute";
import Cuprins from "./pages/Cuprins";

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

  if( path === "/developer") {
    return <Developer />;
  }

  if (path === "/project") {
    return <ProjectPage />;
  }

  if (path === "/contribuie") {
    return <Contribute />;
  }

  if (path === "/cuprins") {
    return <Cuprins />;
  }

  if (path === "/") {
    return <Home />;
  }

  const profile = profiles.find((item) => item.href === path);
  return profile ? <ProfilePage profile={profile} /> : <NotFound />;
}
