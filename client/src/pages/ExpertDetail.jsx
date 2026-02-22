import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { io } from "socket.io-client";

function ExpertDetail() {
    let { id } = useParams();
    let [expert, setExpert] = useState(null);
    let [loading, setLoading] = useState(true);
    let [error, setError] = useState("");

    // fetch expert data
    useEffect(() => {
        fetchExpert();
    }, [id]);

    // listen for real-time slot updates
    useEffect(() => {
        let socket = io("http://localhost:5000");

        socket.on("slotBooked", (data) => {
            // if this update is for the expert we are viewing, mark the slot as booked
            if (data.expertId === id) {
                setExpert((prev) => {
                    if (!prev) return prev;
                    let updatedSlots = prev.availableSlots.map((slot) => {
                        if (slot.date === data.date && slot.time === data.timeSlot) {
                            return { ...slot, isBooked: true };
                        }
                        return slot;
                    });
                    return { ...prev, availableSlots: updatedSlots };
                });
            }
        });

        // cleanup when leaving the page
        return () => {
            socket.disconnect();
        };
    }, [id]);

    async function fetchExpert() {
        setLoading(true);
        try {
            let response = await axios.get(
                "http://localhost:5000/api/experts/" + id
            );
            setExpert(response.data);
        } catch (err) {
            setError("Could not load expert details.");
        }
        setLoading(false);
    }

    // group the slots by date
    function groupSlotsByDate(slots) {
        let groups = {};
        slots.forEach((slot) => {
            if (!groups[slot.date]) {
                groups[slot.date] = [];
            }
            groups[slot.date].push(slot);
        });
        return groups;
    }

    if (loading) return <div className="loading">Loading...</div>;
    if (error) return <div className="error-msg">{error}</div>;
    if (!expert) return <div className="empty-state">Expert not found.</div>;

    let groupedSlots = groupSlotsByDate(expert.availableSlots);

    return (
        <div>
            <Link to="/" className="back-link">← Back to experts</Link>

            <div className="expert-detail">
                <h2>{expert.name}</h2>
                <div className="expert-info">
                    <span>Category: {expert.category}</span>
                    <span>Experience: {expert.experience} years</span>
                    <span>Rating: {expert.rating}/5</span>
                </div>
                <p className="bio">{expert.bio}</p>

                <h3>Available Slots</h3>

                {Object.keys(groupedSlots).map((date) => (
                    <div key={date} className="date-group">
                        <h4>{date}</h4>
                        <div className="slots-list">
                            {groupedSlots[date].map((slot) => (
                                <Link
                                    key={slot._id}
                                    to={
                                        slot.isBooked
                                            ? "#"
                                            : "/book/" +
                                            expert._id +
                                            "?date=" +
                                            slot.date +
                                            "&time=" +
                                            encodeURIComponent(slot.time)
                                    }
                                    onClick={(e) => {
                                        if (slot.isBooked) e.preventDefault();
                                    }}
                                >
                                    <button
                                        className={"slot-btn" + (slot.isBooked ? " booked" : "")}
                                        disabled={slot.isBooked}
                                    >
                                        {slot.time} {slot.isBooked ? "(Booked)" : ""}
                                    </button>
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ExpertDetail;
