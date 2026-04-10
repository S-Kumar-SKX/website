import { useEffect, useState } from "react";
import { useLocation, useRoutes } from "react-router-dom";
import { routes } from "./routes";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function App() {
  const element = useRoutes(routes);
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="site-shell">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main className="site-main">{element}</main>
      <Footer />
    </div>
  );
}

export default App;
