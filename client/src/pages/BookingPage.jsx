import { useState, useEffect } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import axios from "axios";

function BookingPage() {
    let { id } = useParams();
    let [searchParams] = useSearchParams();

    let selectedDate = searchParams.get("date") || "";
    let selectedTime = searchParams.get("time") || "";

    let [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        notes: "",
    });
    let [errors, setErrors] = useState({});
    let [success, setSuccess] = useState("");
    let [serverError, setServerError] = useState("");
    let [submitting, setSubmitting] = useState(false);
    let [expertName, setExpertName] = useState("");

    // fetch expert name for display
    useEffect(() => {
        axios
            .get("http://localhost:5000/api/experts/" + id)
            .then((res) => setExpertName(res.data.name))
            .catch(() => { });
    }, [id]);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
        // clear error for this field when user types
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: "" });
        }
    }

    // simple validation
    function validate() {
        let newErrors = {};
        if (!form.name.trim()) newErrors.name = "Name is required";
        if (!form.email.trim()) newErrors.email = "Email is required";
        else if (!form.email.includes("@")) newErrors.email = "Enter a valid email";
        if (!form.phone.trim()) newErrors.phone = "Phone is required";
        return newErrors;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setSuccess("");
        setServerError("");

        let validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setSubmitting(true);
        try {
            await axios.post("http://localhost:5000/api/bookings", {
                expertId: id,
                name: form.name,
                email: form.email,
                phone: form.phone,
                date: selectedDate,
                timeSlot: selectedTime,
                notes: form.notes,
            });
            setSuccess("Booking created successfully! You will receive a confirmation soon.");
            setForm({ name: "", email: "", phone: "", notes: "" });
            setErrors({});
        } catch (err) {
            if (err.response && err.response.data) {
                setServerError(
                    err.response.data.message || "Something went wrong. Try again."
                );
            } else {
                setServerError("Could not connect to server.");
            }
        }
        setSubmitting(false);
    }

    return (
        <div>
            <Link to={"/expert/" + id} className="back-link">← Back to expert</Link>

            <div className="booking-form">
                <h2>Book a Session</h2>

                {expertName && <p style={{ marginBottom: 12 }}>Expert: <strong>{expertName}</strong></p>}

                <div className="selected-slot-info">
                    Date: {selectedDate} | Time: {selectedTime}
                </div>

                {success && <div className="success-msg">{success}</div>}
                {serverError && <div className="error-msg">{serverError}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                        />
                        {errors.name && <div className="error-text">{errors.name}</div>}
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="text"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                        />
                        {errors.email && <div className="error-text">{errors.email}</div>}
                    </div>

                    <div className="form-group">
                        <label>Phone</label>
                        <input
                            type="text"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                        />
                        {errors.phone && <div className="error-text">{errors.phone}</div>}
                    </div>

                    <div className="form-group">
                        <label>Notes (optional)</label>
                        <textarea
                            name="notes"
                            value={form.notes}
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    <button type="submit" disabled={submitting}>
                        {submitting ? "Booking..." : "Confirm Booking"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default BookingPage;
