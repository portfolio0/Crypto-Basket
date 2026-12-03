import { Route, Routes } from "react-router-dom";
import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import Coin from "./pages/coin/Coin";
import Features from "./pages/features/Features";
import Home from "./pages/home/Home";
import NotFound from "./pages/notfound/NotFound";
import Pricing from "./pages/pricing/Pricing";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/coin/:coinid" element={<Coin />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
