
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "./dashboardmain.css"
import TimeGuide from "../Welcome Dashboard/TimeGuide"
import GraphData from "./Graphdata"
import MonthChart from './MonthChart';
import dashboard from "../../assets/dashboard.jpg"
import { Link } from 'react-router-dom';


const API_BASE = 'https://hotel-banquet.nearprop.com';


function Dashboardmain() {
    const navigate = useNavigate();
    const [hotelsData, setHotelsData] = useState([]);
    const [banquetHallsData, setBanquetHallsData] = useState([]);
    const [showPopup, setShowPopup] = useState(false);
    const [countdown, setCountdown] = useState(5);

    // Fetch Hotels & Banquet Halls
    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem('token');
            // console.log(token)
            if (!token) {
                console.log('No authorization token found. Please login.');
                setShowPopup(true);  // Show the popup when no token is found
                return;
            }
            try {
                // Hotels
                // Hotels
                const hotelsRes = await fetch(`${API_BASE}/api/hotels/owner`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const hotelsJson = await hotelsRes.json();
                // console.log("Hotels JSON:", hotelsJson);

                if (hotelsJson.success) {
                    setHotelsData(hotelsJson.data.hotels);
                }

                // Banquet Halls
                const banquetRes = await fetch(`${API_BASE}/api/banquet-halls/owner`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const banquetJson = await banquetRes.json();
                // console.log("Banquets JSON:", banquetJson);

                if (banquetJson.success) {
                    setBanquetHallsData(banquetJson.data.banquetHalls || []);
                }

            } catch (err) {
                console.log(err)
            }
        };

        fetchData();


        let timer;
        if (showPopup) {
            setCountdown(5); // reset when popup opens

            timer = setInterval(() => {
                setCountdown((prev) => {
                    if (prev === 1) {
                        clearInterval(timer);
                        navigate("/login"); // redirect when countdown ends
                    }
                    return prev - 1;
                });
            }, 1000);
        }

        return () => clearInterval(timer); // cleanup
    }, [showPopup, navigate]);

    return (
        <>
            {showPopup && (
                <div className="popup-modal">
                    <div className="popup-content">
                        <p>Please login to access your dashboard.</p>
                        <p>Redirecting in <b>{countdown}</b> seconds...</p>
                        <br />

                        {/* One button is enough */}
                        <Link to="/login">
                            <button className="dashboard-popup">Go to Login Page</button>
                        </Link>
                    </div>
                </div>
            )}
            <div className="welcomedash">
                <img src={dashboard} className="dashboard-img" alt="Dashboard" />

                <h2 className="dashboard-text">  <TimeGuide /> Welcome to Dashboard</h2>
            </div>

            <div className="stats-container">
                <div className='mystatcards'>
                    <div className='stat-content'>
                        <h2 className='content-titles'> Latest Data of  🏨 Hotels & 🏛️ Banquets</h2>
                    </div>
                    <Link to="/hb" style={{ textDecoration: 'none' }}>
                        <div className="stat-card">
                            <h2 className="stat-title">  🏨Total Hotels </h2>
                            <h4 className="stat-value">{hotelsData.length} <span className="stat-title" > hotels </span> </h4>
                        </div>

                    </Link>
                    <Link to="/hb?tab=banquets" style={{ textDecoration: "none" }}>
                        <div className="stat-card">
                            <h2 className="stat-title">🏛️Total Banquets</h2>
                            <h4 className="stat-value">{banquetHallsData.length} <span className="stat-title" > Banquets </span>  </h4>
                        </div>
                    </Link>
                </div>
                <div className='dashboard-graph-div'>
                    <GraphData />
                    <h4 className='dashboard-graph-heading'> Hotel and Banquet Graph data</h4>
                </div>
                <MonthChart />
            </div>
        </>
    )
}

export default Dashboardmain