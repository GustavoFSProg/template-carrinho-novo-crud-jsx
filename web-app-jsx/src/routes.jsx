// import { useState } from 'react'
import { Container } from "react-bootstrap";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
// import { Store } from './pages/Store'
import { About } from "./pages/About";
import { ShoppingCartProvider } from "./contexts/ShoppingCartContext";
import { Store } from "./pages/Store";
import { Profile } from "./pages/Profile";
import { ProductCreate } from "./pages/ProductCreate";
import { Checkout } from "./pages/Checkout";
import { Cartao } from "./pages/Cartao";
import { Boleto } from "./pages/Boleto";
import { Pix } from "./pages/Pix";
import App from "./App";
import Navbar from "./components/Navbar";

function Routeres() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <ShoppingCartProvider>
        <Container className="mb-4">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<App />} />
              <Route path="/store" element={<Store />} />
              <Route path="/about" element={<About />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/create" element={<ProductCreate />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/cartao" element={<Cartao />} />
              <Route path="/boleto" element={<Boleto />} />
              <Route path="/pix" element={<Pix />} />
            </Routes>
          </BrowserRouter>
        </Container>
      </ShoppingCartProvider>
    </>
  );
}

export default Routeres;
