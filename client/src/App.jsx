import { Routes, Route, Link } from "react-router-dom";
import ExpertList from "./pages/ExpertList";
import ExpertDetail from "./pages/ExpertDetail";
import BookingPage from "./pages/BookingPage";
import MyBookings from "./pages/MyBookings";

function App() {
  return (
    <div>
      <nav className="navbar">
        <Link to="/" className="nav-logo">Expert Booking</Link>
        <div className="nav-links">
          <Link to="/">Experts</Link>
          <Link to="/my-bookings">My Bookings</Link>
        </div>
      </nav>

      <div className="main-content">
        <Routes>
          <Route path="/" element={<ExpertList />} />
          <Route path="/expert/:id" element={<ExpertDetail />} />
          <Route path="/book/:id" element={<BookingPage />} />
          <Route path="/my-bookings" element={<MyBookings />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
