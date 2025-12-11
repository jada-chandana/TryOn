import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Necklaces from "./Necklaces";
import ProductCard from "./ProductCard";
import Earrings from "./Earrings";
import Rings from "./Rings";
import About from "./About";
import Cartpage from "./Cartpage";
import ProductDetails from "./ProductDetails";
import Bracelets from "./Bracelets";
import Component from "./Component";
import Navbar from "./Navbar";
import Home from "./Home";
import HomeItems from "./HomeItems";
import OffersPage from "./Offerspage";
import Notifications from "./Notifications";
import Orderstatus from "./Orderstatus";
import Tracking from "./Trackingpage";
import Payments from "./Payments";
import ContactUs from "./ContactUs";
import Footer from './Footer';
import FAQsPage from './Faqs';
import InvalidOrder from "./InvalidOrder";
import "./App.css";

function App() {
  return (
    <>
      <div className="app-layout">
        <Router>
          <Component />
          <Navbar />
          <div className="content">
            <Routes>
              {/* Main Routes */}
              <Route path="/ProductCard" element={<ProductCard />} />
              <Route path="/Login" element={<Login />} />
              <Route path="/Necklaces" element={<Necklaces />} />
              <Route path="/Earrings" element={<Earrings />} />
              <Route path="/Rings" element={<Rings />} />
              <Route path="/About" element={<About />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/Bracelets" element={<Bracelets />} />
              <Route path="/Cartpage" element={<Cartpage />} />
              <Route path="/ContactUs" element={<ContactUs />} />
              <Route path="/Orders" element={<Orderstatus />} />

              {/* Offers */}
              <Route path="/offers1" element={<OffersPage />} />

              {/* Notifications */}
              <Route path="/Notifications" element={<Notifications />} />

              {/* Tracking */}
              <Route path="/TrackOrder" element={<Tracking />} />

              {/* Payments */}
              <Route path="/Payments" element={<Payments />} />

              {/* FAQs */}
              <Route path="/Faqs" element={<FAQsPage />} />

              <Route path="/Invalid" element={<InvalidOrder />} />

              {/* Home */}
              <Route
                path="/Home"
                element={
                  <>
                    <Home />
                    <HomeItems />
                  </>
                }
              />

              {/* Default */}
              <Route
                path="/"
                element={
                  <>
                    <Home />
                    <HomeItems />
                  </>
                }
              />
            </Routes>
          </div>

          <Footer />
        </Router>
      </div>
    </>
  );
}

export default App;
