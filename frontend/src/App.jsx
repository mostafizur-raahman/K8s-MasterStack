import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
    // States for fetching users
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const baseUrl = import.meta.env.VITE_API_BASE_URL;

        fetch(`${baseUrl}/users/all`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                // 👇 FIX: Extract the 'users' array from the response object
                setUsers(data.users || []);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching users:", err);
                setError(err.message);
                setLoading(false);
            });
    }, []);

    return (
        <>
            <section id="center">
                <div className="hero">
                    <img
                        src={heroImg}
                        className="base"
                        width="170"
                        height="179"
                        alt=""
                    />
                    <img
                        src={reactLogo}
                        className="framework"
                        alt="React logo"
                    />
                    <img src={viteLogo} className="vite" alt="Vite logo" />
                </div>
            </section>

            <div className="ticks"></div>

            {/* --- NEW SECTION: Display Users Name and Email --- */}
            <section
                id="users-section"
                style={{ padding: "2rem", textAlign: "center" }}>
                <h2>User Directory</h2>

                {loading && <p>Loading users...</p>}

                {error && (
                    <p
                        style={{
                            color: "red",
                            backgroundColor: "#ffe6e6",
                            padding: "10px",
                            borderRadius: "5px",
                            display: "inline-block",
                        }}>
                        Error: {error} <br />
                        <small>
                            Make sure your backend is running on port 8001 and
                            CORS is enabled.
                        </small>
                    </p>
                )}

                {!loading && !error && (
                    <ul
                        style={{
                            listStyle: "none",
                            padding: 0,
                            maxWidth: "500px",
                            margin: "0 auto",
                            textAlign: "left",
                        }}>
                        {users.length > 0 ? (
                            users.map((user) => (
                                <li
                                    key={user.id || user.email}
                                    style={{
                                        padding: "15px",
                                        marginBottom: "10px",
                                        backgroundColor: "#f9f9f9",
                                        border: "1px solid #e0e0e0",
                                        borderRadius: "8px",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                    }}>
                                    <div>
                                        <strong
                                            style={{
                                                fontSize: "1.1rem",
                                                color: "#333",
                                            }}>
                                            {user.name}
                                        </strong>
                                    </div>
                                    <span
                                        style={{
                                            color: "#666",
                                            fontStyle: "italic",
                                        }}>
                                        {user.email}
                                    </span>
                                </li>
                            ))
                        ) : (
                            <p style={{ textAlign: "center", color: "#666" }}>
                                No users found in the database. please create
                                first
                            </p>
                        )}
                    </ul>
                )}
            </section>

            <div className="ticks"></div>
            <section id="spacer"></section>
        </>
    );
}

export default App;
