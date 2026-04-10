import Home from "../pages/Home";
import About from "../pages/About";
import Academics from "../pages/Academics";
import Admissions from "../pages/Admissions";
import Notices from "../pages/Notices";
import Contact from "../pages/Contact";

export const routes = [
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
  { path: "/academics", element: <Academics /> },
  { path: "/admissions", element: <Admissions /> },
  { path: "/notices", element: <Notices /> },
  { path: "/contact", element: <Contact /> },
];
