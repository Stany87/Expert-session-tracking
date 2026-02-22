import { useState } from "react";
import axios from "axios";

function MyBookings() {
    let [email, setEmail] = useState("");
    let [bookings, setBookings] = useState([]);
    let [loading, setLoading] = useState(false);
    let [searched, setSearched] = useState(false);
    let [error, setError] = useState("");

    async function handleSearch(e) {
        e.preventDefault();
        if (!email.trim()) return;

        setLoading(true);
        setError("");
        setSearched(true);
        try {
            let response = await axios.get("http://localhost:5000/api/bookings", {
                params: { email: email },
            });
            setBookings(response.data);
        } catch (err) {
            setError("Failed to fetch bookings.");
        }
        setLoading(false);
    }

    return (
        <div>
            <h1 className="page-title">My Bookings</h1>

            <form className="email-search" onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Enter your email to find bookings..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            {loading && <div className="loading">Loading bookings...</div>}
            {error && <div className="error-msg">{error}</div>}

            {!loading && searched && bookings.length === 0 && (
                <div className="empty-state">No bookings found for this email.</div>
            )}

            {bookings.map((booking) => (
                <div key={booking._id} className="booking-item">
                    <h4>{booking.expertName}</h4>
                    <p>Date: {booking.date} | Time: {booking.timeSlot}</p>
                    <p>Booked by: {booking.name}</p>
                    {booking.notes && <p>Notes: {booking.notes}</p>}
                    <span className={"status-badge " + booking.status}>
                        {booking.status}
                    </span>
                </div>
            ))}
        </div>
    );
}

export default MyBookings;
