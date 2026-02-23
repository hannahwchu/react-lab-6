import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import EmployeeManagement from "./pages/EmployeeManagement";
import "./App.css";
import { NameProvider } from "./context/NameContext";

function App() {
  return (
    <NameProvider>
      <BrowserRouter>
        <Header />
        <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/EmployeeManagement" element={<EmployeeManagement />} />
        </Routes>
        </main>
        <Footer year={new Date().getFullYear()} />
      </BrowserRouter>
    </NameProvider>
  );
}

export default App;