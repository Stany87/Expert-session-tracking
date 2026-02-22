import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ExpertList() {
    let [experts, setExperts] = useState([]);
    let [loading, setLoading] = useState(true);
    let [error, setError] = useState("");
    let [search, setSearch] = useState("");
    let [category, setCategory] = useState("");
    let [page, setPage] = useState(1);
    let [totalPages, setTotalPages] = useState(1);

    // fetch experts whenever search, category, or page changes
    useEffect(() => {
        fetchExperts();
    }, [search, category, page]);

    async function fetchExperts() {
        setLoading(true);
        setError("");
        try {
            let response = await axios.get("http://localhost:5000/api/experts", {
                params: {
                    search: search,
                    category: category,
                    page: page,
                    limit: 6,
                },
            });
            setExperts(response.data.experts);
            setTotalPages(response.data.totalPages);
        } catch (err) {
            setError("Failed to load experts. Make sure the server is running.");
        }
        setLoading(false);
    }

    // when user types in search, reset to page 1
    function handleSearchChange(e) {
        setSearch(e.target.value);
        setPage(1);
    }

    function handleCategoryChange(e) {
        setCategory(e.target.value);
        setPage(1);
    }

    return (
        <div>
            <h1 className="page-title">Find an Expert</h1>

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={search}
                    onChange={handleSearchChange}
                />
                <select value={category} onChange={handleCategoryChange}>
                    <option value="">All Categories</option>
                    <option value="Health">Health</option>
                    <option value="Finance">Finance</option>
                    <option value="Technology">Technology</option>
                    <option value="Legal">Legal</option>
                </select>
            </div>

            {loading && <div className="loading">Loading experts...</div>}

            {error && <div className="error-msg">{error}</div>}

            {!loading && !error && experts.length === 0 && (
                <div className="empty-state">No experts found.</div>
            )}

            {!loading &&
                experts.map((expert) => (
                    <div key={expert._id} className="expert-item">
                        <div>
                            <h3>{expert.name}</h3>
                            <p>{expert.category}</p>
                            <div className="expert-meta">
                                <span>{expert.experience} yrs exp</span>
                                <span>Rating: {expert.rating}/5</span>
                            </div>
                        </div>
                        <Link to={"/expert/" + expert._id}>
                            <button className="view-btn">View</button>
                        </Link>
                    </div>
                ))}

            {!loading && totalPages > 1 && (
                <div className="pagination">
                    <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
                        Prev
                    </button>
                    <span>
                        Page {page} of {totalPages}
                    </span>
                    <button
                        disabled={page >= totalPages}
                        onClick={() => setPage(page + 1)}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}

export default ExpertList;
