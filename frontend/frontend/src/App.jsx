import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddReservation from "./pages/AddReservation";
import ReservationList from "./components/ReservationList";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reserve" element={<AddReservation />} />
        <Route path="/reservations" element={<ReservationList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;