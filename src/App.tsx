import { useEffect, type ReactNode } from "react";
import { profile, work } from "./data";
import { usePath } from "./router";
import Footer from "./components/Footer";
import Header from "./components/Header";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cv from "./pages/Cv";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import WorkDetail from "./pages/WorkDetail";

interface Page {
  title: string;
  content: ReactNode;
}

function findPage(path: string): Page {
  if (path === "/") return { title: "Frontend engineer", content: <Home /> };
  if (path === "/about") return { title: "About", content: <About /> };
  if (path === "/cv") return { title: "CV", content: <Cv /> };
  if (path === "/contact") return { title: "Contact", content: <Contact /> };

  const item = work.find((w) => path === `/work/${w.slug}`);
  if (item) return { title: item.title, content: <WorkDetail item={item} /> };

  return { title: "Page not found", content: <NotFound /> };
}

export default function App() {
  const path = usePath();
  const page = findPage(path);

  useEffect(() => {
    document.title = `${page.title} | ${profile.name}`;
  }, [page.title]);

  return (
    <>
      <Header name={profile.name} path={path} />
      <main>{page.content}</main>
      <Footer profile={profile} />
    </>
  );
}
