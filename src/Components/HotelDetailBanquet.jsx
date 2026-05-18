
import React, { useState, useEffect } from "react";
import { showSuccess, showError, showInfo, showWarning } from "../utils/Toast";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMapMarkerAlt,
  faGlobe,
  faEnvelope,
  faPhone,
  faUser,
  faStar,
  faUtensils,
  faGlassCheers,
} from "@fortawesome/free-solid-svg-icons";
import "./HotelBanquetDetails.css";
import { color } from "framer-motion";

const DefaultImage =
  "https://cdn.pixabay.com/photo/2021/12/18/06/13/bar-6878056_1280.jpg";

const API_CONFIG = {
  baseUrl: "https://hotel-banquet.nearprop.com",
};

const HotelDetails = () => {
  const { HotelAndBanquetDetailsId } = useParams();
  console.log(HotelAndBanquetDetailsId)
  console.log("Params:", useParams());
  const location = useLocation();
  const type = location.state?.type || "Hotel";
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [banquet, setBanquet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mainImage, setMainImage] = useState(DefaultImage);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);  // for pop up of see subscription
  const token = localStorage.getItem("token");
  console.log(token)

  const seeDetails = (roomId) => {
    navigate(`/rooms/${roomId}`);
  };

  const fetchProperty = async () => {
    try {
      setLoading(true);
      setError("");

      if (!token) {
        navigate("/login");
        return;
      }

      const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

      if (type === "Hotel") {
        // 1️⃣ Fetch Hotel Data
        const hotelUrl = `${API_CONFIG.baseUrl}/api/hotels/${HotelAndBanquetDetailsId}`;
        const hotelResponse = await axios.get(hotelUrl);
        console.log(hotelResponse)

        const hotelData = hotelResponse.data.data || hotelResponse.data;



        setProperty(hotelData);
        setMainImage(hotelData.images?.[0] || DefaultImage);
      } else if (type === "Banquet") {
        const banquetUrl = `${API_CONFIG.baseUrl}/api/banquet-halls/${HotelAndBanquetDetailsId}`;
        const banquetResponse = await axios.get(banquetUrl, { headers });
        const banquetData = banquetResponse.data.data || banquetResponse.data;

        if (!banquetData) throw new Error("No banquet hall data found");

        setBanquet(banquetData);
        setMainImage(banquetData.images?.[0] || DefaultImage);
      }
    } catch (err) {
      setError(err.message || "Failed to load property data.");
      console.error("Error fetching property:", err);
    } finally {
      setLoading(false);
    }
  };



  // update property 
  const updateProperty = async () => {
    if (!token) {
      alert("No token found, please login to update");
      navigate("/login");
      return;
    }

    if (type === "Hotel") {
      navigate(`/update/hotel/${HotelAndBanquetDetailsId}`, { state: { type } });
    } else {
      navigate(`/update/banquet/${HotelAndBanquetDetailsId}`, { state: { type } });
    }
  };





  // delete hotel and banquet
  const deleteProperty = async () => {
    if (!token) {
      alert("⚠️ You must be logged in to delete a property.");
      navigate("/login");
      return;
    }

    const confirmDelete = window.confirm(`Are you sure you want to delete this ${type}?`);
    if (!confirmDelete) return;

    try {
      const url =
        type === "Hotel"
          ? `${API_CONFIG.baseUrl}/api/hotels/${HotelAndBanquetDetailsId}`
          : `${API_CONFIG.baseUrl}/api/banquet-halls/${HotelAndBanquetDetailsId}`;

      const response = await axios.delete(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.status === 200 || response.status === 204) {
        alert(`✅ ${type} deleted successfully!`);
        navigate("/hb");
      } else {
        throw new Error("Unexpected response from server");
      }
    } catch (err) {
      console.error(`❌ Error deleting ${type}:`, err);
      const message =
        err.response?.data?.message || `Failed to delete ${type}. Please try again.`;
      alert(message);
    }
  };


  const handleNext = () => {
    const images = type === "Hotel" ? (property?.images || [DefaultImage]) : (banquet?.images || [DefaultImage]);
    const nextIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(nextIndex);
    setMainImage(images[nextIndex]);
  };

  const handlePrev = () => {
    const images = type === "Hotel" ? (property?.images || [DefaultImage]) : (banquet?.images || [DefaultImage]);
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setCurrentIndex(prevIndex);
    setMainImage(images[prevIndex]);
  };

  useEffect(() => {
    console.log("Fetching data for type:", type, "ID:", HotelAndBanquetDetailsId);
    fetchProperty();
  }, [HotelAndBanquetDetailsId, token, type]);

  if (loading) return <div className="loading">Loading {type.toLowerCase()} details...</div>;
  if (error) return <div className="error">{error}</div>;
  if (type === "Hotel" && !property) return <div className="error">No hotel data found</div>;
  if (type === "Banquet" && !banquet) return <div className="error">No banquet hall data found</div>;
  const data = type === "Hotel" ? property : banquet;



  const navigateSubscription = () => {
    navigate("/subscription");
  }


  const ToreelPage = () => {
    navigate("/reels")
  }

  const checksubscription = () => {
    // Check if property has subscriptions
    if (property.subscriptions && property.subscriptions.length === 0) {
      alert("❌ Currently you have no any Subscription plan ,  Please subscribe first!");
      return;
    } else {
      navigate("/createroom", { state: { hotelId: HotelAndBanquetDetailsId } });
    }
  };


  console.log(data)
  return (
    <div className="hotel-details-container">
      {/* Header */}

      <br />
      <div className="hotel-header">
        <div style={{ display: "flex", justifyContent: "space-between" }}>

          <h1>{type === "Hotel" ? "🏨" : "🏛️"} {data.name?.toUpperCase()}</h1>
          <button
            onClick={updateProperty}
            style={{
              color: "white",
              background: "blue",
              padding: "10px 12px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Update {type}
          </button>
        </div>
        <br />
        <p className="hotel-location">
          <FontAwesomeIcon icon={faMapMarkerAlt} /> {data.address || data.city}, {data.city}, {data.state}, {data.pincode}
        </p>
      </div>

      <br />
      {/* Image Slider */}
      <div className="image-slider">
        <button onClick={handlePrev} className="slider-btn">‹</button>
        <img
          src={mainImage}
          alt={data.name}
          className="main-image"
          onError={(e) => (e.target.src = DefaultImage)}
        />
        <button onClick={handleNext} className="slider-btn">›</button>
      </div>
      {/* Thumbnails */}
      <div className="thumbs">
        {(type === "Hotel" ? property?.images : banquet?.images || [DefaultImage]).map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Thumb ${idx}`}
            className={idx === currentIndex ? "active" : ""}
            onClick={() => {
              setMainImage(img);
              setCurrentIndex(idx);
            }}
            onError={(e) => (e.target.src = DefaultImage)}
          />
        ))}
      </div>
      {/* Info Section */}
      <div className="hotel-info">
        <h2 className="about-hotel">About {type}</h2>
        <div className="property-status">
          {data?.subscriptions && data.subscriptions.length > 0 ? (
            <div className="contact-info-msg">
              <p className="hotel-location">
                📅 Your Subscription Plan is Valid till :
                <span className="end-date-subscription">
                  {new Date(data.subscriptions[0]?.endDate).toDateString()}
                </span>
              </p>
              <div className="subscription-container">
                <button className="btn" onClick={() => setOpen(true)}>
                  See Subscription
                </button>
                {open && (
                  <div className="popup-overlay" onClick={() => setOpen(false)}>
                    <div className="popup-box" onClick={(e) => e.stopPropagation()}>
                      <h2>Subscriptions</h2>
                      <div className="popup-content">
                        {data.subscriptions?.length > 0 ? (
                          data.subscriptions.map((sub) => (
                            <div key={sub._id} className="subscription-item">
                              <strong>Plan:</strong> {sub.planId?.name || "N/A"} <br />
                              <strong>Plan Type:</strong> {sub.planId?.planType} <br />
                              <strong>Price:</strong> ₹{sub.planId?.price || "1234"} <br />
                              <strong>Room Limit:</strong> {sub.planId?.roomLimit} <br />
                              <strong>Reels Limit:</strong> {sub.planId?.reelsLimit} <br />
                              {/* <strong>Hotel Limit:</strong> {sub.planId?.hotelLimit} <br /> */}
                              {/* <strong>Banquet Hall Limit:</strong> {sub.planId?.banquetHallLimit} <br /> */}
                              <strong>Plan For:</strong> {sub.planId?.planFor} <br />
                              <hr />

                              <strong>Start Date:</strong>{" "}
                              {new Date(sub.startDate).toLocaleDateString()} <br />
                              <strong>End Date:</strong>{" "}
                              {new Date(sub.endDate).toLocaleDateString()} <br />
                              {/* <strong>Payment ID:</strong> {sub.paymentId} <br /> */}
                              <strong>Amount Paid:</strong> ₹{sub.amountPaid} <br />
                              <strong>Discount Applied:</strong> ₹{sub.discountApplied} <br />
                              <strong>Final Price:</strong> ₹{sub.finalPrice} <br />
                              <strong>Payment Status:</strong>{" "}
                              <span style={{ color: sub.isActive ? "green" : "red" }}>
                                {sub.paymentStatus}
                              </span>
                              <hr />
                            </div>
                          ))
                        ) : (
                          <div>No subscriptions</div>
                        )}
                      </div>
                      <button className="close-btn" onClick={() => setOpen(false)}>
                        Close
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="subscription-warning">
              <h2 style={{ color: "red" }} >❌ You have no subscription</h2>
              <button className="rooms-header" onClick={navigateSubscription} >🛒 Buy Subscription</button>
            </div>
          )}
        </div>
        <br />



        <div className="hotel-location">

          {/* <p className="hotel-location"></p> */}
          <p className={`desc ${expanded ? "expanded" : ""}`}>
            {data.description}
          </p>
        </div>
        <button onClick={() => setExpanded(!expanded)} className="more-btn">
          {expanded ? "Less" : "More"}
        </button>
        <br />

        {/* <p> GST {data.gst}</p> */}
        {/* <img src={data.businessLicense} alt="" /> */}

        <br />

        <h2 className="about-hotel"> {type} Location </h2>

        <iframe
          width="100%"
          height="300"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${data.location.coordinates[1]},${data.location.coordinates[0]}&hl=es;z=14&output=embed`}>
        </iframe>

        <br />
        <br />
        <br />
        <h2 className="about-hotel">CONTACT INFO </h2>
        <div className="contact-info-main">
          <p><FontAwesomeIcon icon={faPhone} /> <h4> RegistrationNumber</h4> :  {data.registrationNumber}</p>
          <p><FontAwesomeIcon icon={faPhone} /> <h4> Mobile :</h4>  {data.contactNumber}</p>
          <p><FontAwesomeIcon icon={faPhone} /> <h4> AlternateContact :</h4>  {data.alternateContact}</p>
          <p><FontAwesomeIcon icon={faEnvelope} /><h4> Email :</h4> {data.email}</p>
          <p><FontAwesomeIcon icon={faGlobe} /><h4> Website :</h4>

            <a href={`https://${data.website}`} target="_blank" rel="noreferrer">{data.website}</a></p>
          <p> <h4>Amenities:</h4> {data.amenities?.join(", ") || "None"}</p>
          {type === "Banquet" && (
            <>
              <p><FontAwesomeIcon icon={faUtensils} /> <h4> Capacity:</h4> {data.capacity} guests</p>
              <p><FontAwesomeIcon icon={faGlassCheers} /><h4>  Hall Type:</h4> {data.hallType}</p>
              <p> <h4> Price per Plate:</h4> ₹{data.pricePerPlate}</p>
              <p> <h4>Catering:</h4> {data.cateringAvailable ? "Available" : "Not Available"} ({data.cateringOptions?.join(", ") || "N/A"})</p>
              <p> <h4> Decoration: </h4>{data.decorationAvailable ? "Available" : "Not Available"}</p>
              <p> <h4> Parking:</h4> {data.parkingCapacity} vehicles</p>
              <p> <h4>Amenities:</h4> {data.amenities?.join(", ") || "None"}</p>
              <p> <h4>Event Types:</h4> {data.eventTypes?.join(", ") || "None"}</p>
            </>
          )}
        </div>
      </div>

      {type === "Hotel" && (
        <div className="rooms-section-container">
          {/* Header with Add Room button */}
          <div className="rooms-section-header">
            <h3 className="about-hotel">Rooms</h3>
            <button onClick={checksubscription} className="rooms-header">

              Add room

            </button>
          </div>

          {/* Rooms Grid */}
          {property.rooms?.length > 0 && (
            <div className="rooms-section">
              <div className="rooms-grid">
                {property.rooms.map((room) => (
                  <div key={room._id} className="room-card">
                    <img
                      src={room.images?.[0] || DefaultImage}
                      alt={room.type}
                      onError={(e) => (e.target.src = DefaultImage)}
                    />
                    <div className="contact-info-room">
                      <h3 className="room-title">
                        {room.type} Room - ₹{room.finalPrice}
                      </h3>
                      <p className="room-number">Room No: {room.roomNumber}</p>
                      <p className="room-features">Features: {room.features.join(", ")}</p>
                      <p className="room-services">Services: {room.services.join(", ")}</p>
                      <button onClick={() => seeDetails(room._id)} className="view-details-button">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}


      {/* Reels (Hotel Only) */}
      {type === "Hotel" && property.reels?.items?.length > 0 && (
        <div className="reels-section">
          <h2 className="about-hotel">Hotel Reels</h2>
          {property.reels.items.map((reel) => (
            <div key={reel._id} className="reel-card">
              <video className="reel-video" controls src={reel.content} />
              <p>{reel.title}</p>
              <p>Views: {reel.viewCount} | Shares: {reel.shareCount} | {reel.likesCount}</p>
            </div>
          ))}

          <button className="addreel" onClick={ToreelPage} >  Add More Reel</button>
          {/* <button className="addreel" onClick={DeleteReel} >  Delete Reel</button> */}
        </div>


      )}

      {/* Reviews */}
      {data.reviews?.items?.length > 0 && (
        <div className="reviews-section">
          <h2 className="about-hotel">Reviews</h2>
          {data.reviews.items.map((review) => (
            <div key={review._id} className="review-card">
              <p>
                <FontAwesomeIcon icon={faUser} /> {review.userId?.name} —
                <span className="rating">
                  {Array(review.rating)
                    .fill()
                    .map((_, i) => (
                      <FontAwesomeIcon key={i} icon={faStar} />
                    ))}
                </span>
              </p>
              <p>💬 "{review.comment}"</p>
            </div>
          ))}
        </div>
      )}
      <br />

      <button
        onClick={deleteProperty}
        style={{
          color: "white",
          background: "red",
          padding: "8px 12px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        🗑 Delete {type}
      </button>

    </div>
  );
};

export default HotelDetails;
