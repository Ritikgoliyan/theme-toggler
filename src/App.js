import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Rooms from "./components/Rooms";
import Footer from "./components/Footer";
function App() {
  return (
    <ThemeProvider>
      <Header />
      <Hero />
      <Rooms />
      <Footer />
    </ThemeProvider>
  );
}

export default App;
