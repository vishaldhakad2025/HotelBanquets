// import React, { useState, useCallback, useEffect, useRef } from 'react';
// import { showSuccess, showError, showInfo, showWarning } from "../src/utils/Toast";
// import axios from 'axios';
// import './AddProperty.css';

// const baseurl = "https://hotel-banquet.nearprop.com";
// const GOOGLE_MAPS_API_KEY = 'AIzaSyAepBinSy2JxyEvbidFz_AnFYFsFlFqQo4';

// // Google Maps Location Picker Component
// const GoogleMapLocationPicker = ({
//   latitude,
//   longitude,
//   onLocationChange,
//   isVisible = true
// }) => {
//   const mapRef = useRef(null);
//   const mapInstanceRef = useRef(null);
//   const markerRef = useRef(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Load Google Maps script
//   useEffect(() => {
//     if (window.google && window.google.maps) {
//       setIsLoading(false);
//       return;
//     }

//     const script = document.createElement('script');
//     script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places`;
//     script.async = true;
//     script.defer = true;

//     script.onload = () => {
//       setIsLoading(false);
//     };

//     script.onerror = () => {
//       setError('Failed to load Google Maps');
//       setIsLoading(false);
//     };

//     document.head.appendChild(script);

//     return () => {
//       if (document.head.contains(script)) {
//         document.head.removeChild(script);
//       }
//     };
//   }, []);

//   // Initialize map
//   useEffect(() => {
//     if (isLoading || error || !window.google || !mapRef.current || !isVisible) return;

//     const defaultLat = parseFloat(latitude) || 22.7196; // Default to Indore, India
//     const defaultLng = parseFloat(longitude) || 75.8577;

//     const map = new window.google.maps.Map(mapRef.current, {
//       center: { lat: defaultLat, lng: defaultLng },
//       zoom: 13,
//       mapTypeControl: true,
//       streetViewControl: true,
//       fullscreenControl: true,
//     });

//     mapInstanceRef.current = map;

//     // Create marker
//     const marker = new window.google.maps.Marker({
//       position: { lat: defaultLat, lng: defaultLng },
//       map: map,
//       draggable: true,
//       title: 'Property Location',
//     });

//     markerRef.current = marker;

//     // Handle marker drag
//     marker.addListener('dragend', () => {
//       const position = marker.getPosition();
//       const lat = position.lat();
//       const lng = position.lng();
//       onLocationChange(lat.toFixed(6), lng.toFixed(6));
//     });

//     // Handle map click
//     map.addListener('click', (event) => {
//       const lat = event.latLng.lat();
//       const lng = event.latLng.lng();

//       marker.setPosition({ lat, lng });
//       onLocationChange(lat.toFixed(6), lng.toFixed(6));
//     });

//     // Add search box if element exists
//     const searchInput = document.getElementById('map-search-input');
//     if (searchInput) {
//       const searchBox = new window.google.maps.places.SearchBox(searchInput);

//       // Bias the SearchBox results towards current map's viewport
//       map.addListener('bounds_changed', () => {
//         searchBox.setBounds(map.getBounds());
//       });

//       searchBox.addListener('places_changed', () => {
//         const places = searchBox.getPlaces();
//         if (places.length === 0) return;

//         const place = places[0];
//         if (!place.geometry || !place.geometry.location) return;

//         const lat = place.geometry.location.lat();
//         const lng = place.geometry.location.lng();

//         map.setCenter({ lat, lng });
//         map.setZoom(15);
//         marker.setPosition({ lat, lng });
//         onLocationChange(lat.toFixed(6), lng.toFixed(6));
//       });
//     }

//   }, [isLoading, error, latitude, longitude, onLocationChange, isVisible]);

//   // Update marker position when props change
//   useEffect(() => {
//     if (!markerRef.current || !mapInstanceRef.current) return;

//     const lat = parseFloat(latitude);
//     const lng = parseFloat(longitude);

//     if (!isNaN(lat) && !isNaN(lng)) {
//       const newPosition = { lat, lng };
//       markerRef.current.setPosition(newPosition);
//       mapInstanceRef.current.setCenter(newPosition);
//     }
//   }, [latitude, longitude]);

//   if (!isVisible) return null;

//   if (error) {
//     return (
//       <div style={{
//         padding: '20px',
//         border: '1px solid #dc3545',
//         borderRadius: '8px',
//         backgroundColor: '#f8d7da',
//         color: '#721c24',
//         textAlign: 'center'
//       }}>
//         <strong>Map Error:</strong> {error}
//       </div>
//     );
//   }

//   return (
//     <div style={{ marginTop: '20px' }}>
//       <div style={{ marginBottom: '10px' }}>
//         <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
//           Search Location
//         </label>
//         <input
//           id="map-search-input"
//           type="text"
//           placeholder="Search for a location..."
//           style={{
//             width: '100%',
//             padding: '10px',
//             border: '1px solid #ddd',
//             borderRadius: '5px',
//             fontSize: '14px'
//           }}
//         />
//       </div>

//       {isLoading ? (
//         <div style={{
//           height: '400px',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           backgroundColor: '#f8f9fa',
//           border: '1px solid #dee2e6',
//           borderRadius: '8px'
//         }}>
//           <div>Loading Google Maps...</div>
//         </div>
//       ) : (
//         <div
//           ref={mapRef}
//           style={{
//             height: '400px',
//             width: '100%',
//             border: '1px solid #ddd',
//             borderRadius: '8px'
//           }}
//         />
//       )}

//       <div style={{
//         marginTop: '10px',
//         padding: '10px',
//         backgroundColor: '#e9ecef',
//         borderRadius: '5px',
//         fontSize: '12px',
//         color: '#495057'
//       }}>
//         <strong>Instructions:</strong> Click anywhere on the map or drag the red marker to set the location.
//         You can also search for a specific address using the search box above.
//       </div>
//     </div>
//   );
// };

// const AddProperty = () => {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [propertyType, setPropertyType] = useState('Hotel');
//   const [hotelId, setHotelId] = useState(null);
//   const [banquetId, setBanquetId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [showMap, setShowMap] = useState(false);

//   const [formData, setFormData] = useState({
//     // Common Fields
//     name: '',
//     description: '',
//     address: '',
//     pinCode: '',
//     city: '',
//     state: '',
//     districtId: '',
//     latitude: '',
//     longitude: '',
//     contactNumber: '',
//     alternateContact: '',
//     email: '',
//     website: '',
//     registrationNumber: '',
//     gstNumber: '',
//     gst: '',
//     amenities: [],

//     // Hotel Specific
//     totalRooms: '',
//     totalBeds: '',
//     monthlyCollection: '',
//     pendingDues: '',
//     totalCapacity: '',
//     occupiedSpace: '',
//     beds: [],
//     summerPrice: '',
//     winterPrice: '',
//     type: 'Hotel',

//     // Banquet Specific
//     capacity: '',
//     pricePerEvent: '',
//     eventTypes: [],
//     cateringOptions: [],
//     cateringAvailable: false,
//     pricePerPlate: '',
//     decorationAvailable: false,
//     parkingCapacity: '',

//     // Files
//     images: null,
//     businessLicense: null,
//   });

//   // Available options
//   const amenityOptions = [
//     'WiFi', 'Parking', 'AC', 'Swimming Pool', 'Gym', 'Restaurant',
//     'Room Service', 'Laundry', 'Conference Room', 'Spa', 'Bar',
//     'Garden', 'Balcony', 'Kitchen', 'Elevator', 'Security'
//   ];

//   const eventTypeOptions = ['wedding', 'conference', 'birthday', 'anniversary', 'corporate', 'other'];
//   const cateringOptionsList = ['veg', 'non-veg', 'both'];

//   // Handle location change from map
//   const handleLocationChange = useCallback((lat, lng) => {
//     setFormData(prev => ({
//       ...prev,
//       latitude: lat,
//       longitude: lng
//     }));
//   }, []);

//   // Validation rules
//   const validateStep = useCallback((step) => {
//     const newErrors = {};

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   }, [formData, propertyType]);

//   const handleChange = useCallback((e) => {
//     const { name, value, files, type, checked } = e.target;

//     setFormData(prev => {
//       if (name === 'images' || name === 'businessLicense') {
//         return { ...prev, [name]: files };
//       } else if (type === 'checkbox') {
//         if (name === 'amenities' || name === 'eventTypes' || name === 'cateringOptions') {
//           const updatedArray = checked
//             ? [...prev[name], value]
//             : prev[name].filter((item) => item !== value);
//           return { ...prev, [name]: updatedArray };
//         } else {
//           return { ...prev, [name]: checked };
//         }
//       } else {
//         return { ...prev, [name]: value };
//       }
//     });

//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: undefined }));
//     }
//   }, [errors]);

//   const handleBedsChange = useCallback((index, value) => {
//     setFormData(prev => {
//       const updatedBeds = [...prev.beds];
//       updatedBeds[index] = value;
//       return { ...prev, beds: updatedBeds };
//     });
//   }, []);

//   const nextStep = useCallback((e) => {
//     e.preventDefault(); // Prevent form submission
//     setCurrentStep(prev => Math.min(prev + 1, 3));
//   }, []);

//   const prevStep = useCallback(() => {
//     setCurrentStep(prev => Math.max(prev - 1, 1));
//   }, []);

//   const goToStep = useCallback((step) => {
//     setCurrentStep(step);
//   }, []);

//   const resetForm = useCallback(() => {
//     setFormData({
//       name: '', description: '', address: '', pinCode: '', city: '', state: '',
//       districtId: '', latitude: '', longitude: '', contactNumber: '', alternateContact: '',
//       email: '', website: '', registrationNumber: '', gstNumber: '', gst: '',
//       amenities: [], totalRooms: '', totalBeds: '', monthlyCollection: '',
//       pendingDues: '', totalCapacity: '', occupiedSpace: '', beds: [],
//       summerPrice: '', winterPrice: '', type: 'Hotel', capacity: '',
//       pricePerEvent: '', eventTypes: [], cateringOptions: [], hallType: '',
//       cateringAvailable: false, pricePerPlate: '', decorationAvailable: false,
//       parkingCapacity: '', images: null, businessLicense: null
//     });
//     setCurrentStep(1);
//     setErrors({});
//     setHotelId(null);
//     setBanquetId(null);
//     setShowMap(false);
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateStep(3)) return;

//     setLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         alert('Token not found. Please login again.');
//         setLoading(false);
//         return;
//       }

//       // Create FormData only if there are files, otherwise use JSON
//       const hasFiles = (formData.images && formData.images.length > 0) ||
//         (propertyType === 'Hotel' && formData.businessLicense && formData.businessLicense.length > 0);

//       let requestData;
//       let headers = {
//         Authorization: `Bearer ${token}`,
//       };

//       if (hasFiles) {
//         // Use FormData for file uploads
//         requestData = new FormData();

//         // Append common fields

//         const commonFields = {
//           name: formData.name,
//           description: formData.description,
//           city: formData.city,
//           state: formData.state,
//           districtId: formData.districtId,
//           pincode: formData.pinCode,
//           address: formData.address,
//           contactNumber: formData.contactNumber,
//           alternateContact: formData.alternateContact,
//           email: formData.email,
//           website: formData.website,
//         };

//         Object.entries(commonFields).forEach(([key, value]) => {
//           if (value !== null && value !== undefined && value !== '') {
//             requestData.append(key, value);
//           }
//         });

//         // Handle coordinates
//         if (formData.latitude.trim() !== '' && formData.longitude.trim() !== '') {
//           requestData.append('latitude', parseFloat(formData.latitude));
//           requestData.append('longitude', parseFloat(formData.longitude));

//           // For banquet, also add location object
//           if (propertyType === 'Banquet') {
//             const location = {
//               type: 'Point',
//               coordinates: [parseFloat(formData.longitude), parseFloat(formData.latitude)]
//             };
//             requestData.append('location', JSON.stringify(location));
//           }
//         }

//         if (propertyType === 'Hotel') {
//           // Hotel-specific fields
//           const hotelFields = {
//             type: formData.type,
//             registrationNumber: formData.registrationNumber,
//             gst: formData.gst,
//             totalRooms: parseInt(formData.totalRooms),
//             totalBeds: parseInt(formData.totalBeds),
//             monthlyCollection: formData.monthlyCollection ? parseFloat(formData.monthlyCollection) : undefined,
//             pendingDues: formData.pendingDues ? parseFloat(formData.pendingDues) : undefined,
//             totalCapacity: formData.totalCapacity ? parseInt(formData.totalCapacity) : undefined,
//             occupiedSpace: formData.occupiedSpace ? parseInt(formData.occupiedSpace) : undefined,
//           };

//           Object.entries(hotelFields).forEach(([key, value]) => {
//             if (value !== null && value !== undefined && value !== '') {
//               requestData.append(key, value);
//             }
//           });

//           // Seasonal pricing for hotel
//           if (formData.summerPrice || formData.winterPrice) {
//             const seasonalPrice = {};
//             if (formData.summerPrice) seasonalPrice.summer = parseFloat(formData.summerPrice);
//             if (formData.winterPrice) seasonalPrice.winter = parseFloat(formData.winterPrice);
//             requestData.append('seasonalPrice', JSON.stringify(seasonalPrice));
//           }

//           // Beds array
//           if (formData.beds && formData.beds.length > 0) {
//             const bedsArray = formData.beds.map(bed => parseInt(bed)).filter(bed => !isNaN(bed) && bed > 0);
//             if (bedsArray.length > 0) {
//               requestData.append('beds', JSON.stringify(bedsArray));
//             }
//           }

//           // Business license files
//           if (formData.businessLicense && formData.businessLicense.length > 0) {
//             Array.from(formData.businessLicense).forEach((file) => {
//               requestData.append('businessLicense', file);
//             });
//           }
//         } else if (propertyType === 'Banquet') {
//           // Banquet-specific fields
//           const banquetFields = {
//             capacity: parseInt(formData.capacity),
//             pricePerEvent: parseFloat(formData.pricePerEvent),
//             gstNumber: formData.gstNumber,
//             hallType: formData.hallType || 'indoor',
//             cateringAvailable: formData.cateringAvailable,
//             pricePerPlate: formData.pricePerPlate ? parseFloat(formData.pricePerPlate) : undefined,
//             decorationAvailable: formData.decorationAvailable,
//             parkingCapacity: formData.parkingCapacity ? parseInt(formData.parkingCapacity) : undefined,
//           };

//           Object.entries(banquetFields).forEach(([key, value]) => {
//             if (value !== null && value !== undefined && value !== '') {
//               requestData.append(key, value);
//             }
//           });

//           // Seasonal pricing for banquet
//           if (formData.summerPrice || formData.winterPrice) {
//             const seasonalPrice = {};
//             if (formData.summerPrice) seasonalPrice.summer = parseFloat(formData.summerPrice);
//             if (formData.winterPrice) seasonalPrice.winter = parseFloat(formData.winterPrice);
//             requestData.append('seasonalPrice', JSON.stringify(seasonalPrice));
//           }

//           // Event types and catering options
//           if (formData.eventTypes.length > 0) {
//             requestData.append('eventTypes', JSON.stringify(formData.eventTypes));
//           }
//           if (formData.cateringOptions.length > 0) {
//             requestData.append('cateringOptions', JSON.stringify(formData.cateringOptions));
//           }
//         }

//         // Amenities (common for both)
//         if (formData.amenities.length > 0) {
//           requestData.append('amenities', JSON.stringify(formData.amenities));
//         }

//         // Images
//         if (formData.images && formData.images.length > 0) {
//           Array.from(formData.images).forEach((file) => {
//             requestData.append('images', file);
//           });
//         }

//       } else {
//         // Use JSON for requests without files
//         headers['Content-Type'] = 'application/json';

//         requestData = {
//           name: formData.name,
//           description: formData.description,
//           city: formData.city,
//           state: formData.state,
//           districtId: formData.districtId,
//           pincode: formData.pinCode,
//           address: formData.address,
//           contactNumber: formData.contactNumber,
//           alternateContact: formData.alternateContact,
//           email: formData.email,
//           website: formData.website,
//           amenities: formData.amenities,
//         };

//         // Add coordinates
//         if (formData.latitude.trim() !== '' && formData.longitude.trim() !== '') {
//           requestData.latitude = parseFloat(formData.latitude);
//           requestData.longitude = parseFloat(formData.longitude);

//           if (propertyType === 'Banquet') {
//             requestData.location = {
//               type: 'Point',
//               coordinates: [parseFloat(formData.longitude), parseFloat(formData.latitude)]
//             };
//           }
//         }

//         if (propertyType === 'Hotel') {
//           requestData = {
//             ...requestData,
//             type: formData.type,
//             registrationNumber: formData.registrationNumber,
//             gst: formData.gst,
//             totalRooms: parseInt(formData.totalRooms),
//             totalBeds: parseInt(formData.totalBeds),
//           };

//           if (formData.monthlyCollection) requestData.monthlyCollection = parseFloat(formData.monthlyCollection);
//           if (formData.pendingDues) requestData.pendingDues = parseFloat(formData.pendingDues);
//           if (formData.totalCapacity) requestData.totalCapacity = parseInt(formData.totalCapacity);
//           if (formData.occupiedSpace) requestData.occupiedSpace = parseInt(formData.occupiedSpace);

//           if (formData.summerPrice || formData.winterPrice) {
//             requestData.seasonalPrice = {};
//             if (formData.summerPrice) requestData.seasonalPrice.summer = parseFloat(formData.summerPrice);
//             if (formData.winterPrice) requestData.seasonalPrice.winter = parseFloat(formData.winterPrice);
//           }

//           if (formData.beds && formData.beds.length > 0) {
//             const bedsArray = formData.beds.map(bed => parseInt(bed)).filter(bed => !isNaN(bed) && bed > 0);
//             if (bedsArray.length > 0) {
//               requestData.beds = bedsArray;
//             }
//           }
//         } else if (propertyType === 'Banquet') {
//           requestData = {
//             ...requestData,
//             capacity: parseInt(formData.capacity),
//             pricePerEvent: parseFloat(formData.pricePerEvent),
//             gstNumber: formData.gstNumber,
//             hallType: formData.hallType || 'indoor',
//             cateringAvailable: formData.cateringAvailable,
//             decorationAvailable: formData.decorationAvailable,
//             eventTypes: formData.eventTypes,
//             cateringOptions: formData.cateringOptions,
//           };

//           if (formData.pricePerPlate) requestData.pricePerPlate = parseFloat(formData.pricePerPlate);
//           if (formData.parkingCapacity) requestData.parkingCapacity = parseInt(formData.parkingCapacity);

//           if (formData.summerPrice || formData.winterPrice) {
//             requestData.seasonalPrice = {};
//             if (formData.summerPrice) requestData.seasonalPrice.summer = parseFloat(formData.summerPrice);
//             if (formData.winterPrice) requestData.seasonalPrice.winter = parseFloat(formData.winterPrice);
//           }
//         }
//       }

//       const url = propertyType === 'Hotel'
//         ? `${baseurl}/api/hotels`
//         : `${baseurl}/api/banquet-halls`;
//       console.log(propertyType)
//       console.log('Sending request to:', url);
//       console.log('Request data:', hasFiles ? 'FormData (check network tab)' : requestData);
//       console.log('Headers:', headers);

//       const config = {
//         method: 'post',
//         url,
//         data: requestData,
//         headers,
//         timeout: 30000,
//       };

//       console.log(config.headers)

//       if (hasFiles) {
//         config.headers['Content-Type'] = 'multipart/form-data';
//       }

//       const res = await axios(config);


//       showSuccess(res.data.message || `${propertyType} created successfully!`);

//       if (propertyType === 'Hotel' && res.data?.data?.hotelId) {
//         setHotelId(res.data.data.hotelId);
//       } else if (propertyType === 'Banquet' && (res.data?.data?._id || res.data?.data?.banquetHallId)) {
//         setBanquetId(res.data.data._id || res.data.data.banquetHallId);
//       }


//       console.log('Success:', res.data);
//     } catch (error) {
//       console.error('Full error object:', error);
//       console.error('Error response:', error.response?.data);
//       console.error('Status:', error.response?.status);
//       console.error('Headers:', error.response?.headers);

//       let errorMessage = 'Failed to save property. ';

//       if (error.code === 'ECONNABORTED') {
//         errorMessage = 'Request timeout. Please check your internet connection and try again.';
//       } else if (error.response?.status === 0 || !error.response) {
//         errorMessage = 'Network error. Please check if the server is running and accessible.';
//       } else if (error.response?.status === 400) {
//         errorMessage = error.response?.data?.message || 'Invalid data provided. Please check your inputs.';
//       } else if (error.response?.status === 401) {
//         errorMessage = 'Authentication failed. Please login again.';
//       } else if (error.response?.status === 403) {
//         errorMessage = 'Access denied. You may not have permission to perform this action.';
//       } else if (error.response?.status === 500) {
//         errorMessage = 'Server error. Please try again later or contact support.';
//       } else {
//         errorMessage = error.response?.data?.message || error.response?.data?.error || errorMessage;
//       }

//       alert(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadHotel = async (id) => {
//     if (!id) return;

//     setLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         alert('Token not found. Please login again.');
//         return;
//       }

//       const res = await axios.get(`${baseurl}/api/hotels/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const hotel = res.data.data;
//       setHotelId(hotel.hotelId || id);
//       setPropertyType('Hotel');

//       setFormData({
//         name: hotel.name || '',
//         description: hotel.description || '',
//         address: hotel.address || '',
//         pinCode: hotel.pincode || '',
//         city: hotel.city || '',
//         state: hotel.state || '',
//         districtId: hotel.districtId || '',
//         latitude: hotel.latitude || hotel.location?.coordinates?.[1] || '',
//         longitude: hotel.longitude || hotel.location?.coordinates?.[0] || '',
//         contactNumber: hotel.contactNumber || '',
//         alternateContact: hotel.alternateContact || '',
//         email: hotel.email || '',
//         website: hotel.website || '',
//         registrationNumber: hotel.registrationNumber || '',
//         gst: hotel.gst || '',
//         gstNumber: '',
//         amenities: hotel.amenities || [],
//         totalRooms: hotel.totalRooms || '',
//         totalBeds: hotel.totalBeds || '',
//         beds: hotel.beds || [],
//         type: hotel.type || 'Hotel',
//         monthlyCollection: hotel.monthlyCollection || '',
//         pendingDues: hotel.pendingDues || '',
//         totalCapacity: hotel.totalCapacity || '',
//         occupiedSpace: hotel.occupiedSpace || '',
//         summerPrice: hotel.seasonalPrice?.summer || '',
//         winterPrice: hotel.seasonalPrice?.winter || '',
//         capacity: '',
//         pricePerEvent: '',
//         eventTypes: [],
//         cateringOptions: [],
//         hallType: '',
//         cateringAvailable: false,
//         pricePerPlate: '',
//         decorationAvailable: false,
//         parkingCapacity: '',
//         images: null,
//         businessLicense: null,
//       });

//       setCurrentStep(1);
//     } catch (error) {
//       console.error('Failed to load hotel:', error);
//       alert('Failed to load hotel data');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadBanquet = async (id) => {
//     if (!id) return;

//     setLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         alert('Token not found. Please login again.');
//         return;
//       }

//       const res = await axios.get(`${baseurl}/api/banquet-halls/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const banquet = res.data.data;
//       setBanquetId(banquet.banquetHallId || banquet._id || id);
//       setPropertyType('Banquet');

//       setFormData({
//         name: banquet.name || '',
//         description: banquet.description || '',
//         address: banquet.address || '',
//         pinCode: banquet.pincode || '',
//         city: banquet.city || '',
//         state: banquet.state || '',
//         districtId: banquet.districtId || '',
//         latitude: banquet.latitude || banquet.location?.coordinates?.[1] || '',
//         longitude: banquet.longitude || banquet.location?.coordinates?.[0] || '',
//         contactNumber: banquet.contactNumber || '',
//         alternateContact: banquet.alternateContact || '',
//         email: banquet.email || '',
//         website: banquet.website || '',
//         gstNumber: banquet.gstNumber || '',
//         gst: '',
//         registrationNumber: '',
//         amenities: banquet.amenities || [],
//         capacity: banquet.capacity || '',
//         pricePerEvent: banquet.pricePerEvent || '',
//         summerPrice: banquet.seasonalPrice?.summer || '',
//         winterPrice: banquet.seasonalPrice?.winter || '',
//         eventTypes: banquet.eventTypes || [],
//         cateringOptions: banquet.cateringOptions || [],
//         hallType: banquet.hallType || '',
//         cateringAvailable: banquet.cateringAvailable || false,
//         pricePerPlate: banquet.pricePerPlate || '',
//         decorationAvailable: banquet.decorationAvailable || false,
//         parkingCapacity: banquet.parkingCapacity || '',
//         totalRooms: '',
//         totalBeds: '',
//         beds: [],
//         type: 'Hotel',
//         monthlyCollection: '',
//         pendingDues: '',
//         totalCapacity: '',
//         occupiedSpace: '',
//         images: null,
//         businessLicense: null,
//       });

//       setCurrentStep(1);
//     } catch (error) {
//       console.error('Failed to load banquet hall:', error);
//       alert('Failed to load banquet hall data');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleLoadProperty = async () => {
//     const id = propertyType === 'Hotel' ? hotelId : banquetId;
//     if (!id) {
//       alert(`Please enter a ${propertyType} ID`);
//       return;
//     }

//     if (propertyType === 'Hotel') {
//       await loadHotel(id);
//     } else {
//       await loadBanquet(id);
//     }
//   };

//   const renderFormError = (fieldName) => {
//     return errors[fieldName] ? (
//       <div className="error-message" style={{ color: 'red', fontSize: '12px', marginTop: '4px' }}>
//         {errors[fieldName]}
//       </div>
//     ) : null;
//   };

//   return (
//     <>
//       <div className='add-properties'>
//         <h1 className='my-title'>Add Properties</h1>
//       </div>
//       <div className="propertybody">
//         <div className="property-container">
//           <div className="form-tabs">
//             <div className="tab-buttons">
//               <button
//                 type="button"
//                 className="tab-button"
//                 onClick={() => setPropertyType("Hotel")}
//                 style={{
//                   background: propertyType === "Hotel" ? "darkcyan" : "#f0f0f0",
//                   color: propertyType === "Hotel" ? "#fff" : "#1e2a44",
//                   padding: "10px 20px",
//                   borderRadius: "10px 0 0 10px",
//                   border: "none",
//                   fontWeight: "600",
//                   cursor: "pointer",
//                   transition: "all 0.3s ease",
//                 }}
//               >
//                 Hotel
//               </button>
//               <button
//                 type="button"
//                 className="tab-button"
//                 onClick={() => setPropertyType('Banquet')}
//                 style={{
//                   background: propertyType === 'Banquet' ? "darkcyan" : '#f0f0f0',
//                   color: propertyType === 'Banquet' ? '#fff' : '#1e2a44',
//                   padding: '10px 20px',
//                   borderRadius: '0 10px 10px 0',
//                   border: 'none',
//                   fontWeight: '600',
//                   cursor: 'pointer',
//                   transition: 'all 0.3s ease',
//                 }}
//               >
//                 Banquet
//               </button>
//             </div>

//             {/* Progress Chain */}
//             <div className="chain-container">
//               <div className="chain-link">
//                 <div
//                   className={`circle ${currentStep === 1 ? 'active' : ''}`}
//                   onClick={() => goToStep(1)}
//                   style={{ cursor: 'pointer' }}
//                 >
//                   1
//                 </div>
//                 <div className={`chain chain-1 ${currentStep > 1 ? 'active' : ''}`}></div>
//               </div>
//               <div className="chain-link">
//                 <div
//                   className={`circle ${currentStep === 2 ? 'active' : ''}`}
//                   onClick={() => goToStep(2)}
//                   style={{ cursor: 'pointer' }}
//                 >
//                   2
//                 </div>
//                 <div className={`chain chain-2 ${currentStep > 2 ? 'active' : ''}`}></div>
//               </div>
//               <div className="chain-link">
//                 <div
//                   className={`circle ${currentStep === 3 ? 'active' : ''}`}
//                   onClick={() => goToStep(3)}
//                   style={{ cursor: 'pointer' }}
//                 >
//                   3
//                 </div>
//               </div>
//             </div>
//           </div>

//           <form className="property-form" onSubmit={handleSubmit}>
//             {currentStep === 1 && (
//               <div className="form-section">
//                 <h2>{propertyType} Basic Information</h2>
//                 {/* <div className="form-group">
//                   <label>Enter {propertyType} ID (to edit existing)</label>
//                   <div className='form-btn' style={{ display: 'flex', gap: '15px' }}>
//                     <input
//                       type="text"
//                       value={propertyType === 'Hotel' ? (hotelId || '') : (banquetId || '')}
//                       onChange={(e) => propertyType === 'Hotel' ? setHotelId(e.target.value) : setBanquetId(e.target.value)}
//                       placeholder={`Enter ${propertyType} ID`}
//                     />
//                     <button type="button" onClick={handleLoadProperty} disabled={loading}>
//                       {loading ? 'Loading...' : 'Load'}
//                     </button>
//                     <button type="button" onClick={resetForm}>
//                       Clear Form
//                     </button>
//                   </div>
//                 </div> */}
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Name *</label>
//                     <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter name" />
//                     {renderFormError('name')}
//                   </div>
//                 </div>
//                 <div className="form-group">
//                   <label>Description</label>
//                   <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Enter description" rows="3" />
//                 </div>
//                 <div className="form-group">
//                   <label>Address *</label>
//                   <textarea name="address" value={formData.address} onChange={handleChange} placeholder="Enter complete address" rows="2" />
//                   {renderFormError('address')}
//                 </div>
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Pin Code *</label>
//                     <input type="text" name="pinCode" value={formData.pinCode} onChange={handleChange} placeholder="Enter pin code" />
//                     {renderFormError('pinCode')}
//                   </div>
//                   <div className="form-group">
//                     <label>City *</label>
//                     <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="Enter city" />
//                     {renderFormError('city')}
//                   </div>
//                   <div className="form-group">
//                     <label>State *</label>
//                     <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="Enter state" />
//                     {renderFormError('state')}
//                   </div>
//                 </div>
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>District ID *</label>
//                     <input type="text" name="districtId" value={formData.districtId} onChange={handleChange} placeholder="Enter district ID" />
//                     {renderFormError('districtId')}
//                   </div>

//                 </div>

//                 <div className="form-group" style={{ marginTop: '20px' }}>
//                   <button
//                     type="button"
//                     onClick={() => setShowMap(!showMap)}
//                     style={{
//                       padding: '12px 24px',
//                       backgroundColor: showMap ? '#dc3545' : '#007bff',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '8px',
//                       cursor: 'pointer',
//                       fontSize: '14px',
//                       fontWeight: '600',
//                       transition: 'all 0.3s ease',
//                       marginBottom: '15px',
//                       display: 'flex',
//                       alignItems: 'center',
//                       gap: '8px'
//                     }}
//                   >
//                     <span>{showMap ? '🗺️ Hide Map' : '📍 Select Location on Map'}</span>
//                   </button>

//                   <GoogleMapLocationPicker
//                     latitude={formData.latitude}
//                     longitude={formData.longitude}
//                     onLocationChange={handleLocationChange}
//                     isVisible={showMap}
//                   />

//                   {(formData.latitude && formData.longitude) && (
//                     <div style={{
//                       marginTop: '10px',
//                       padding: '12px',
//                       backgroundColor: '#d1ecf1',
//                       border: '1px solid #bee5eb',
//                       borderRadius: '6px',
//                       fontSize: '13px',
//                       color: '#0c5460'
//                     }}>
//                       <strong>Selected Coordinates:</strong><br />
//                       Latitude: {formData.latitude}<br />
//                       Longitude: {formData.longitude}
//                     </div>
//                   )}

//                   <div className="form-group">
//                     <label>Latitude *</label>
//                     <input type="number" name="latitude" value={formData.latitude} onChange={handleChange} placeholder="Enter latitude" step="any" />
//                     {renderFormError('latitude')}
//                   </div>
//                   <div className="form-group">
//                     <label>Longitude *</label>
//                     <input type="number" name="longitude" value={formData.longitude} onChange={handleChange} placeholder="Enter longitude" step="any" />
//                     {renderFormError('longitude')}
//                   </div>
//                 </div>

//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Contact Number *</label>
//                     <input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleChange} placeholder="Enter contact number" required />
//                     {renderFormError('contactNumber')}
//                   </div>
//                   <div className="form-group">
//                     <label>Alternate Contact</label>
//                     <input type="tel" name="alternateContact" value={formData.alternateContact} onChange={handleChange} placeholder="Enter alternate contact" required />
//                   </div>
//                 </div>
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Email *</label>
//                     <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter email" required />
//                     {renderFormError('email')}
//                   </div>
//                   <div className="form-group">
//                     <label>Website</label>
//                     <input type="url" name="website" value={formData.website} onChange={handleChange} placeholder="Enter website URL" />
//                   </div>
//                 </div>
//                 {propertyType === 'Hotel' && (
//                   <div className="form-row">
//                     <div className="form-group">
//                       <label>Type</label>
//                       <select name="type" value={formData.type} onChange={handleChange}>
//                         <option value="Hotel">Hotel</option>
//                       </select>
//                     </div>
//                     <div className="form-group">
//                       <label>Registration Number *</label>
//                       <input type="text" name="registrationNumber" value={formData.registrationNumber} onChange={handleChange} placeholder="Enter registration number" />
//                       {renderFormError('registrationNumber')}
//                     </div>
//                     <div className="form-group">
//                       <label>GST Number</label>
//                       <input type="text" name="gst" value={formData.gst} onChange={handleChange} placeholder="Enter GST number" />
//                     </div>
//                   </div>
//                 )}
//                 {propertyType === 'Banquet' && (
//                   <div className="form-row">
//                     <div className="form-group">
//                       <label>GST Number *</label>
//                       <input type="text" name="gstNumber" value={formData.gstNumber} onChange={handleChange} placeholder="Enter GST number" />
//                       {renderFormError('gstNumber')}
//                     </div>
//                     <div className="form-group">
//                       <label>Hall Type</label>
//                       <select name="hallType" value={formData.hallType} onChange={handleChange}>
//                         <option value="">Select type</option>
//                         <option value="indoor">Indoor</option>
//                         <option value="outdoor">Outdoor</option>
//                         <option value="both">Both</option>
//                       </select>
//                     </div>
//                   </div>
//                 )}


//                 <div className="form-group">
//                   <label>Amenities</label>
//                   <div
//                     className="checkbox-grid"
//                     style={{
//                       display: "grid",
//                       gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
//                       gap: "10px",
//                     }}
//                   >
//                     {amenityOptions.map((amenity) => (
//                       <label
//                         key={amenity}
//                         style={{ display: "flex", alignItems: "center", gap: "8px" }}
//                       >
//                         <input
//                           type="checkbox"
//                           name="amenities"
//                           value={amenity}
//                           checked={formData.amenities.includes(amenity)}
//                           onChange={handleChange}
//                         />
//                         <span>{amenity}</span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             )}
//             {currentStep === 2 && propertyType === 'Hotel' && (
//               <div className="form-section">
//                 <h2>Hotel Capacity & Details</h2>
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Total Rooms *</label>
//                     <input type="number" name="totalRooms" value={formData.totalRooms} onChange={handleChange} placeholder="Enter total rooms" min="1" />
//                     {renderFormError('totalRooms')}
//                   </div>
//                   <div className="form-group">
//                     <label>Total Beds *</label>
//                     <input type="number" name="totalBeds" value={formData.totalBeds} onChange={handleChange} placeholder="Enter total beds" min="1" />
//                     {renderFormError('totalBeds')}
//                   </div>
//                 </div>
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Total Capacity</label>
//                     <input type="number" name="totalCapacity" value={formData.totalCapacity} onChange={handleChange} placeholder="Enter total capacity" min="1" />
//                   </div>
//                   <div className="form-group">
//                     <label>Occupied Space</label>
//                     <input type="number" name="occupiedSpace" value={formData.occupiedSpace} onChange={handleChange} placeholder="Enter occupied space" min="0" />
//                   </div>
//                 </div>
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Monthly Collection</label>
//                     <input type="number" name="monthlyCollection" value={formData.monthlyCollection} onChange={handleChange} placeholder="Enter monthly collection" min="0" step="0.01" />
//                   </div>
//                   <div className="form-group">
//                     <label>Pending Dues</label>
//                     <input type="number" name="pendingDues" value={formData.pendingDues} onChange={handleChange} placeholder="Enter pending dues" min="0" step="0.01" />
//                   </div>
//                 </div>
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Summer Price</label>
//                     <input type="number" name="summerPrice" value={formData.summerPrice} onChange={handleChange} placeholder="Enter summer price" min="0" step="0.01" />
//                   </div>
//                   <div className="form-group">
//                     <label>Winter Price</label>
//                     <input type="number" name="winterPrice" value={formData.winterPrice} onChange={handleChange} placeholder="Enter winter price" min="0" step="0.01" />
//                   </div>
//                 </div>
//                 {formData.totalRooms && Number(formData.totalRooms) > 0 && (
//                   <div className="form-group">
//                     {/* <label>Beds per Room</label>
//                     <div className="beds-configuration" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', marginTop: '10px' }}>
//                       {[...Array(Number(formData.totalRooms))].map((_, index) => (
//                         <div key={index} className="bed-input">
//                           <label>Room {index + 1} Beds</label>
//                           <input type="number" value={formData.beds[index] || ''} onChange={(e) => handleBedsChange(index, e.target.value)} placeholder={`Beds in room ${index + 1}`} min="1" />
//                         </div>
//                       ))}
//                     </div> */}
//                   </div>
//                 )}
//               </div>
//             )}
//             {currentStep === 2 && propertyType === 'Banquet' && (
//               <div className="form-section">
//                 <h2>Banquet Hall Details</h2>
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Capacity *</label>
//                     <input type="number" name="capacity" value={formData.capacity} onChange={handleChange} placeholder="Enter maximum capacity" min="1" />
//                     {renderFormError('capacity')}
//                   </div>
//                   <div className="form-group">
//                     <label>Price Per Event *</label>
//                     <input type="number" name="pricePerEvent" value={formData.pricePerEvent} onChange={handleChange} placeholder="Enter base price per event" min="0" step="0.01" />
//                     {renderFormError('pricePerEvent')}
//                   </div>
//                 </div>
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Summer Price</label>
//                     <input type="number" name="summerPrice" value={formData.summerPrice} onChange={handleChange} placeholder="Enter summer season price" min="0" step="0.01" />
//                   </div>
//                   <div className="form-group">
//                     <label>Winter Price</label>
//                     <input type="number" name="winterPrice" value={formData.winterPrice} onChange={handleChange} placeholder="Enter winter season price" min="0" step="0.01" />
//                   </div>
//                 </div>
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Parking Capacity</label>
//                     <input type="number" name="parkingCapacity" value={formData.parkingCapacity} onChange={handleChange} placeholder="Enter parking capacity" min="0" />
//                   </div>
//                   {formData.cateringAvailable && (
//                     <div className="form-row">
//                       <div className="form-group">
//                         <label>Price Per Plate</label>
//                         <input
//                           type="number"
//                           name="pricePerPlate"
//                           value={formData.pricePerPlate}
//                           onChange={handleChange}
//                           placeholder="Enter price per plate"
//                           min="0"
//                           step="0.01"
//                         />
//                       </div>
//                     </div>
//                   )}
//                   <div className="form-row">
//                     <div className="form-group">
//                       <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                         <input
//                           type="checkbox"
//                           name="cateringAvailable"
//                           checked={formData.cateringAvailable}
//                           onChange={handleChange}
//                           style={{ width: 'auto', margin: 0 }}
//                         />
//                         Catering Available
//                       </label>
//                     </div>
//                   </div>
//                   <div className="form-group">
//                     <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                       <input type="checkbox" name="decorationAvailable" checked={formData.decorationAvailable} onChange={handleChange} style={{ width: 'auto', margin: 0 }} />
//                       Decoration Services Available
//                     </label>
//                   </div>
//                 </div>
//                 <div className="form-group">
//                   <label>Event Types * (Select at least one)</label>
//                   <div className="checkbox-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px' }}>
//                     {eventTypeOptions.map((type) => (
//                       <label key={type} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                         <input type="checkbox" name="eventTypes" value={type} checked={formData.eventTypes.includes(type)} onChange={handleChange} />
//                         <span style={{ textTransform: 'capitalize' }}>{type}</span>
//                       </label>
//                     ))}
//                   </div>
//                   {renderFormError('eventTypes')}
//                 </div>
//                 <div className="form-group">
//                   <label>Catering Options * (Select at least one)</label>
//                   <div className="checkbox-grid" style={{ display: 'flex', gap: '20px' }}>
//                     {cateringOptionsList.map((option) => (
//                       <label key={option} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                         <input type="checkbox" name="cateringOptions" value={option} checked={formData.cateringOptions.includes(option)} onChange={handleChange} />
//                         <span style={{ textTransform: 'capitalize' }}>{option.replace('-', ' ')}</span>
//                       </label>
//                     ))}
//                   </div>
//                   {renderFormError('cateringOptions')}
//                 </div>
//               </div>
//             )}
//             {currentStep === 3 && (
//               <div className="form-section">
//                 <h2>Upload Documents & Images</h2>
//                 <div className="form-group">
//                   <label>Property Images</label>
//                   <input type="file" name="images" onChange={handleChange} multiple accept="image/*" />
//                   <small style={{ color: '#666', fontSize: '12px' }}>You can select multiple images. Supported formats: JPG, PNG, WebP</small>
//                   {formData.images && formData.images.length > 0 && (
//                     <div style={{ marginTop: '8px', color: '#007bff' }}>{formData.images.length} file(s) selected</div>
//                   )}
//                 </div>
//                 {propertyType === 'Hotel' && (
//                   <div className="form-group">
//                     <label>Business License Documents</label>
//                     <input type="file" name="businessLicense" onChange={handleChange} multiple accept=".pdf,image/*" />
//                     <small style={{ color: '#666', fontSize: '12px' }}>Upload business license, registration documents, etc. Supported formats: PDF, JPG, PNG</small>
//                     {formData.businessLicense && formData.businessLicense.length > 0 && (
//                       <div style={{ marginTop: '8px', color: '#007bff' }}>{formData.businessLicense.length} file(s) selected</div>
//                     )}
//                   </div>
//                 )}
//                 <div className="form-summary" style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
//                   <h3>Property Summary</h3>
//                   <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
//                     <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Name:</strong> {formData.name || 'Not provided'}</div>
//                     <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Type:</strong> {propertyType} {propertyType === 'Hotel' ? `(${formData.type})` : ''}</div>
//                     <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>City:</strong> {formData.city || 'Not provided'}</div>
//                     <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Contact:</strong> {formData.contactNumber || 'Not provided'}</div>
//                     {propertyType === 'Hotel' && (
//                       <>
//                         <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Total Rooms:</strong> {formData.totalRooms || 'Not provided'}</div>
//                         <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Total Beds:</strong> {formData.totalBeds || 'Not provided'}</div>
//                       </>
//                     )}
//                     {propertyType === 'Banquet' && (
//                       <>
//                         <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Capacity:</strong> {formData.capacity || 'Not provided'}</div>
//                         <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Price Per Event:</strong> ₹{formData.pricePerEvent || 'Not provided'}</div>
//                       </>
//                     )}
//                     <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Amenities:</strong> {formData.amenities.length} selected</div>
//                     <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Location:</strong> {(formData.latitude && formData.longitude) ? `${formData.latitude}, ${formData.longitude}` : 'Not provided'}</div>
//                   </div>
//                 </div>
//               </div>
//             )}
//             <div className="form-navigation" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px', padding: '20px 0', borderTop: '1px solid #eee' }}>
//               <div>
//                 {currentStep > 1 && (
//                   <button
//                     type="button"
//                     onClick={prevStep}
//                     style={{
//                       padding: '10px 20px',
//                       backgroundColor: '#6c757d',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '5px',
//                       cursor: 'pointer'
//                     }}
//                   >
//                     ← Back
//                   </button>
//                 )}
//               </div>
//               <div>
//                 {currentStep < 3 ? (
//                   <button
//                     type="button"
//                     onClick={nextStep}
//                     style={{
//                       padding: '10px 20px',
//                       backgroundColor: 'darkcyan',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '5px',
//                       cursor: 'pointer'
//                     }}
//                   >
//                     Next →
//                   </button>
//                 ) : (
//                   <button
//                     type="submit"
//                     disabled={loading}
//                     style={{
//                       padding: '12px 30px',
//                       backgroundColor: loading ? '#6c757d' : '#28a745',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '5px',
//                       cursor: loading ? 'not-allowed' : 'pointer',
//                       fontSize: '16px',
//                       fontWeight: '600'
//                     }}
//                   >
//                     {loading ? 'Saving...' : (propertyType === 'Hotel' && hotelId ? 'Update Hotel' : propertyType === 'Hotel' ? 'Create Hotel' : banquetId ? 'Update Banquet Hall' : 'Create Banquet Hall')}
//                   </button>
//                 )}
//               </div>
//             </div>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// };

// export default AddProperty;






import React, { useState, useCallback, useEffect, useRef } from 'react';
import { showSuccess } from "../src/utils/Toast";
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // सिर्फ redirect के लिए
import './AddProperty.css';

const baseurl = "https://hotel-banquet.nearprop.com";
const GOOGLE_MAPS_API_KEY = 'AIzaSyAepBinSy2JxyEvbidFz_AnFYFsFlFqQo4';

// Google Maps Location Picker Component (बिल्कुल वैसा ही)
const GoogleMapLocationPicker = ({
  latitude,
  longitude,
  onLocationChange,
  isVisible = true
}) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (window.google && window.google.maps) {
      setIsLoading(false);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places`;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      setIsLoading(false);
    };

    script.onerror = () => {
      setError('Failed to load Google Maps');
      setIsLoading(false);
    };

    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  useEffect(() => {
    if (isLoading || error || !window.google || !mapRef.current || !isVisible) return;

    const defaultLat = parseFloat(latitude) || 22.7196;
    const defaultLng = parseFloat(longitude) || 75.8577;

    const map = new window.google.maps.Map(mapRef.current, {
      center: { lat: defaultLat, lng: defaultLng },
      zoom: 13,
      mapTypeControl: true,
      streetViewControl: true,
      fullscreenControl: true,
    });

    mapInstanceRef.current = map;

    const marker = new window.google.maps.Marker({
      position: { lat: defaultLat, lng: defaultLng },
      map: map,
      draggable: true,
      title: 'Property Location',
    });

    markerRef.current = marker;

    marker.addListener('dragend', () => {
      const position = marker.getPosition();
      const lat = position.lat();
      const lng = position.lng();
      onLocationChange(lat.toFixed(6), lng.toFixed(6));
    });

    map.addListener('click', (event) => {
      const lat = event.latLng.lat();
      const lng = event.latLng.lng();

      marker.setPosition({ lat, lng });
      onLocationChange(lat.toFixed(6), lng.toFixed(6));
    });

    const searchInput = document.getElementById('map-search-input');
    if (searchInput) {
      const searchBox = new window.google.maps.places.SearchBox(searchInput);

      map.addListener('bounds_changed', () => {
        searchBox.setBounds(map.getBounds());
      });

      searchBox.addListener('places_changed', () => {
        const places = searchBox.getPlaces();
        if (places.length === 0) return;

        const place = places[0];
        if (!place.geometry || !place.geometry.location) return;

        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();

        map.setCenter({ lat, lng });
        map.setZoom(15);
        marker.setPosition({ lat, lng });
        onLocationChange(lat.toFixed(6), lng.toFixed(6));
      });
    }

  }, [isLoading, error, latitude, longitude, onLocationChange, isVisible]);

  useEffect(() => {
    if (!markerRef.current || !mapInstanceRef.current) return;

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    if (!isNaN(lat) && !isNaN(lng)) {
      const newPosition = { lat, lng };
      markerRef.current.setPosition(newPosition);
      mapInstanceRef.current.setCenter(newPosition);
    }
  }, [latitude, longitude]);

  if (!isVisible) return null;

  if (error) {
    return (
      <div style={{
        padding: '20px',
        border: '1px solid #dc3545',
        borderRadius: '8px',
        backgroundColor: '#f8d7da',
        color: '#721c24',
        textAlign: 'center'
      }}>
        <strong>Map Error:</strong> {error}
      </div>
    );
  }

  return (
    <div style={{ marginTop: '20px' }}>
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
          Search Location
        </label>
        <input
          id="map-search-input"
          type="text"
          placeholder="Search for a location..."
          style={{
            width: '100%',
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '5px',
            fontSize: '14px'
          }}
        />
      </div>

      {isLoading ? (
        <div style={{
          height: '400px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f8f9fa',
          border: '1px solid #dee2e6',
          borderRadius: '8px'
        }}>
          <div>Loading Google Maps...</div>
        </div>
      ) : (
        <div
          ref={mapRef}
          style={{
            height: '400px',
            width: '100%',
            border: '1px solid #ddd',
            borderRadius: '8px'
          }}
        />
      )}

      <div style={{
        marginTop: '10px',
        padding: '10px',
        backgroundColor: '#e9ecef',
        borderRadius: '5px',
        fontSize: '12px',
        color: '#495057'
      }}>
        <strong>Instructions:</strong> Click anywhere on the map or drag the red marker to set the location.
        You can also search for a specific address using the search box above.
      </div>
    </div>
  );
};

const AddProperty = () => {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [propertyType, setPropertyType] = useState('Hotel');
  const [hotelId, setHotelId] = useState(null);
  const [banquetId, setBanquetId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showMap, setShowMap] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    address: '',
    pinCode: '',
    city: '',
    state: '',
    districtId: '',
    latitude: '',
    longitude: '',
    contactNumber: '',
    alternateContact: '',
    email: '',
    website: '',
    registrationNumber: '',
    gstNumber: '',
    gst: '',
    amenities: [],

    totalRooms: '',
    totalBeds: '',
    monthlyCollection: '',
    pendingDues: '',
    totalCapacity: '',
    occupiedSpace: '',
    beds: [],
    summerPrice: '',
    winterPrice: '',
    type: 'Hotel',

    capacity: '',
    pricePerEvent: '',
    eventTypes: [],
    cateringOptions: [],
    cateringAvailable: false,
    pricePerPlate: '',
    decorationAvailable: false,
    parkingCapacity: '',

    images: null,
    businessLicense: null,
  });

  const amenityOptions = [
    'WiFi', 'Parking', 'AC', 'Swimming Pool', 'Gym', 'Restaurant',
    'Room Service', 'Laundry', 'Conference Room', 'Spa', 'Bar',
    'Garden', 'Balcony', 'Kitchen', 'Elevator', 'Security'
  ];

  const eventTypeOptions = ['wedding', 'conference', 'birthday', 'anniversary', 'corporate', 'other'];
  const cateringOptionsList = ['veg', 'non-veg', 'both'];

  const handleLocationChange = useCallback((lat, lng) => {
    setFormData(prev => ({
      ...prev,
      latitude: lat,
      longitude: lng
    }));
    setErrors(prev => ({ ...prev, latitude: undefined, longitude: undefined }));
  }, []);

  // Validation - सिर्फ required fields check
  const validateCurrentStep = () => {
    const newErrors = {};

    // Step 1 - Common fields
    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.pinCode.trim()) newErrors.pinCode = 'Pin Code is required';
      if (!formData.city.trim()) newErrors.city = 'City is required';
      if (!formData.state.trim()) newErrors.state = 'State is required';
      if (!formData.districtId.trim()) newErrors.districtId = 'District ID is required';
      if (!formData.latitude.trim()) newErrors.latitude = 'Latitude is required';
      if (!formData.longitude.trim()) newErrors.longitude = 'Longitude is required';
      if (!formData.contactNumber.trim()) newErrors.contactNumber = 'Contact Number is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';

      if (propertyType === 'Hotel' && !formData.registrationNumber.trim()) {
        newErrors.registrationNumber = 'Registration Number is required';
      }
      if (propertyType === 'Banquet' && !formData.gstNumber.trim()) {
        newErrors.gstNumber = 'GST Number is required';
      }
    }

    // Step 2
    if (currentStep === 2) {
      if (propertyType === 'Hotel') {
        if (!formData.totalRooms.trim()) newErrors.totalRooms = 'Total Rooms is required';
        if (!formData.totalBeds.trim()) newErrors.totalBeds = 'Total Beds is required';
      }
      if (propertyType === 'Banquet') {
        if (!formData.capacity.trim()) newErrors.capacity = 'Capacity is required';
        if (!formData.pricePerEvent.trim()) newErrors.pricePerEvent = 'Price Per Event is required';
        if (formData.eventTypes.length === 0) newErrors.eventTypes = 'Select at least one event type';
        if (formData.cateringOptions.length === 0) newErrors.cateringOptions = 'Select at least one catering option';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = useCallback((e) => {
    const { name, value, files, type, checked } = e.target;

    setFormData(prev => {
      if (name === 'images' || name === 'businessLicense') {
        return { ...prev, [name]: files };
      } else if (type === 'checkbox') {
        if (name === 'amenities' || name === 'eventTypes' || name === 'cateringOptions') {
          const updatedArray = checked
            ? [...prev[name], value]
            : prev[name].filter((item) => item !== value);
          return { ...prev, [name]: updatedArray };
        } else {
          return { ...prev, [name]: checked };
        }
      } else {
        return { ...prev, [name]: value };
      }
    });

    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
    if (name === 'eventTypes') setErrors(prev => ({ ...prev, eventTypes: undefined }));
    if (name === 'cateringOptions') setErrors(prev => ({ ...prev, cateringOptions: undefined }));
  }, [errors]);

  const nextStep = useCallback((e) => {
    e.preventDefault();
    if (validateCurrentStep()) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  }, [currentStep, formData, propertyType]);

  const prevStep = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  }, []);

  const goToStep = useCallback((step) => {
    setCurrentStep(step);
  }, []);

  const resetForm = useCallback(() => {
    setFormData({
      name: '', description: '', address: '', pinCode: '', city: '', state: '',
      districtId: '', latitude: '', longitude: '', contactNumber: '', alternateContact: '',
      email: '', website: '', registrationNumber: '', gstNumber: '', gst: '',
      amenities: [], totalRooms: '', totalBeds: '', monthlyCollection: '',
      pendingDues: '', totalCapacity: '', occupiedSpace: '', beds: [],
      summerPrice: '', winterPrice: '', type: 'Hotel', capacity: '',
      pricePerEvent: '', eventTypes: [], cateringOptions: [], hallType: '',
      cateringAvailable: false, pricePerPlate: '', decorationAvailable: false,
      parkingCapacity: '', images: null, businessLicense: null
    });
    setCurrentStep(1);
    setErrors({});
    setHotelId(null);
    setBanquetId(null);
    setShowMap(false);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Final validation on submit
    if (!validateCurrentStep()) return;

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Token not found. Please login again.');
        setLoading(false);
        return;
      }

      const hasFiles = (formData.images && formData.images.length > 0) ||
        (propertyType === 'Hotel' && formData.businessLicense && formData.businessLicense.length > 0);

      let requestData;
      let headers = {
        Authorization: `Bearer ${token}`,
      };

      if (hasFiles) {
        requestData = new FormData();

        const commonFields = {
          name: formData.name,
          description: formData.description,
          city: formData.city,
          state: formData.state,
          districtId: formData.districtId,
          pincode: formData.pinCode,
          address: formData.address,
          contactNumber: formData.contactNumber,
          alternateContact: formData.alternateContact,
          email: formData.email,
          website: formData.website,
        };

        Object.entries(commonFields).forEach(([key, value]) => {
          if (value !== null && value !== undefined && value !== '') {
            requestData.append(key, value);
          }
        });

        if (formData.latitude.trim() !== '' && formData.longitude.trim() !== '') {
          requestData.append('latitude', parseFloat(formData.latitude));
          requestData.append('longitude', parseFloat(formData.longitude));

          if (propertyType === 'Banquet') {
            const location = {
              type: 'Point',
              coordinates: [parseFloat(formData.longitude), parseFloat(formData.latitude)]
            };
            requestData.append('location', JSON.stringify(location));
          }
        }

        if (propertyType === 'Hotel') {
          const hotelFields = {
            type: formData.type,
            registrationNumber: formData.registrationNumber,
            gst: formData.gst,
            totalRooms: parseInt(formData.totalRooms),
            totalBeds: parseInt(formData.totalBeds),
            monthlyCollection: formData.monthlyCollection ? parseFloat(formData.monthlyCollection) : undefined,
            pendingDues: formData.pendingDues ? parseFloat(formData.pendingDues) : undefined,
            totalCapacity: formData.totalCapacity ? parseInt(formData.totalCapacity) : undefined,
            occupiedSpace: formData.occupiedSpace ? parseInt(formData.occupiedSpace) : undefined,
          };

          Object.entries(hotelFields).forEach(([key, value]) => {
            if (value !== null && value !== undefined && value !== '') {
              requestData.append(key, value);
            }
          });

          if (formData.summerPrice || formData.winterPrice) {
            const seasonalPrice = {};
            if (formData.summerPrice) seasonalPrice.summer = parseFloat(formData.summerPrice);
            if (formData.winterPrice) seasonalPrice.winter = parseFloat(formData.winterPrice);
            requestData.append('seasonalPrice', JSON.stringify(seasonalPrice));
          }

          if (formData.beds && formData.beds.length > 0) {
            const bedsArray = formData.beds.map(bed => parseInt(bed)).filter(bed => !isNaN(bed) && bed > 0);
            if (bedsArray.length > 0) {
              requestData.append('beds', JSON.stringify(bedsArray));
            }
          }

          if (formData.businessLicense && formData.businessLicense.length > 0) {
            Array.from(formData.businessLicense).forEach((file) => {
              requestData.append('businessLicense', file);
            });
          }
        } else if (propertyType === 'Banquet') {
          const banquetFields = {
            capacity: parseInt(formData.capacity),
            pricePerEvent: parseFloat(formData.pricePerEvent),
            gstNumber: formData.gstNumber,
            hallType: formData.hallType || 'indoor',
            cateringAvailable: formData.cateringAvailable,
            pricePerPlate: formData.pricePerPlate ? parseFloat(formData.pricePerPlate) : undefined,
            decorationAvailable: formData.decorationAvailable,
            parkingCapacity: formData.parkingCapacity ? parseInt(formData.parkingCapacity) : undefined,
          };

          Object.entries(banquetFields).forEach(([key, value]) => {
            if (value !== null && value !== undefined && value !== '') {
              requestData.append(key, value);
            }
          });

          if (formData.summerPrice || formData.winterPrice) {
            const seasonalPrice = {};
            if (formData.summerPrice) seasonalPrice.summer = parseFloat(formData.summerPrice);
            if (formData.winterPrice) seasonalPrice.winter = parseFloat(formData.winterPrice);
            requestData.append('seasonalPrice', JSON.stringify(seasonalPrice));
          }

          if (formData.eventTypes.length > 0) {
            requestData.append('eventTypes', JSON.stringify(formData.eventTypes));
          }
          if (formData.cateringOptions.length > 0) {
            requestData.append('cateringOptions', JSON.stringify(formData.cateringOptions));
          }
        }

        if (formData.amenities.length > 0) {
          requestData.append('amenities', JSON.stringify(formData.amenities));
        }

        if (formData.images && formData.images.length > 0) {
          Array.from(formData.images).forEach((file) => {
            requestData.append('images', file);
          });
        }

      } else {
        headers['Content-Type'] = 'application/json';

        requestData = {
          name: formData.name,
          description: formData.description,
          city: formData.city,
          state: formData.state,
          districtId: formData.districtId,
          pincode: formData.pinCode,
          address: formData.address,
          contactNumber: formData.contactNumber,
          alternateContact: formData.alternateContact,
          email: formData.email,
          website: formData.website,
          amenities: formData.amenities,
        };

        if (formData.latitude.trim() !== '' && formData.longitude.trim() !== '') {
          requestData.latitude = parseFloat(formData.latitude);
          requestData.longitude = parseFloat(formData.longitude);

          if (propertyType === 'Banquet') {
            requestData.location = {
              type: 'Point',
              coordinates: [parseFloat(formData.longitude), parseFloat(formData.latitude)]
            };
          }
        }

        if (propertyType === 'Hotel') {
          requestData = {
            ...requestData,
            type: formData.type,
            registrationNumber: formData.registrationNumber,
            gst: formData.gst,
            totalRooms: parseInt(formData.totalRooms),
            totalBeds: parseInt(formData.totalBeds),
          };

          if (formData.monthlyCollection) requestData.monthlyCollection = parseFloat(formData.monthlyCollection);
          if (formData.pendingDues) requestData.pendingDues = parseFloat(formData.pendingDues);
          if (formData.totalCapacity) requestData.totalCapacity = parseInt(formData.totalCapacity);
          if (formData.occupiedSpace) requestData.occupiedSpace = parseInt(formData.occupiedSpace);

          if (formData.summerPrice || formData.winterPrice) {
            requestData.seasonalPrice = {};
            if (formData.summerPrice) requestData.seasonalPrice.summer = parseFloat(formData.summerPrice);
            if (formData.winterPrice) requestData.seasonalPrice.winter = parseFloat(formData.winterPrice);
          }

          if (formData.beds && formData.beds.length > 0) {
            const bedsArray = formData.beds.map(bed => parseInt(bed)).filter(bed => !isNaN(bed) && bed > 0);
            if (bedsArray.length > 0) {
              requestData.beds = bedsArray;
            }
          }
        } else if (propertyType === 'Banquet') {
          requestData = {
            ...requestData,
            capacity: parseInt(formData.capacity),
            pricePerEvent: parseFloat(formData.pricePerEvent),
            gstNumber: formData.gstNumber,
            hallType: formData.hallType || 'indoor',
            cateringAvailable: formData.cateringAvailable,
            decorationAvailable: formData.decorationAvailable,
            eventTypes: formData.eventTypes,
            cateringOptions: formData.cateringOptions,
          };

          if (formData.pricePerPlate) requestData.pricePerPlate = parseFloat(formData.pricePerPlate);
          if (formData.parkingCapacity) requestData.parkingCapacity = parseInt(formData.parkingCapacity);

          if (formData.summerPrice || formData.winterPrice) {
            requestData.seasonalPrice = {};
            if (formData.summerPrice) requestData.seasonalPrice.summer = parseFloat(formData.summerPrice);
            if (formData.winterPrice) requestData.seasonalPrice.winter = parseFloat(formData.winterPrice);
          }
        }
      }

      const url = propertyType === 'Hotel'
        ? `${baseurl}/api/hotels`
        : `${baseurl}/api/banquet-halls`;

      const config = {
        method: 'post',
        url,
        data: requestData,
        headers,
        timeout: 30000,
      };

      if (hasFiles) {
        config.headers['Content-Type'] = 'multipart/form-data';
      }

      const res = await axios(config);

      showSuccess(res.data.message || `${propertyType} created successfully!`);

      navigate('/hb'); // Success पर redirect

    } catch (error) {
      console.error('Full error object:', error);
      console.error('Error response:', error.response?.data);

      let errorMessage = 'Failed to save property. ';

      if (error.code === 'ECONNABORTED') {
        errorMessage = 'Request timeout. Please check your internet connection and try again.';
      } else if (error.response?.status === 0 || !error.response) {
        errorMessage = 'Network error. Please check if the server is running and accessible.';
      } else if (error.response?.status === 400) {
        errorMessage = error.response?.data?.message || 'Invalid data provided. Please check your inputs.';
      } else if (error.response?.status === 401) {
        errorMessage = 'Authentication failed. Please login again.';
      } else if (error.response?.status === 403) {
        errorMessage = 'Access denied. You may not have permission to perform this action.';
      } else if (error.response?.status === 500) {
        errorMessage = 'Server error. Please try again later or contact support.';
      } else {
        errorMessage = error.response?.data?.message || error.response?.data?.error || errorMessage;
      }

      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const renderFormError = (fieldName) => {
    return errors[fieldName] ? (
      <div style={{ color: 'red', fontSize: '12px', marginTop: '4px' }}>
        {errors[fieldName]}
      </div>
    ) : null;
  };

  return (
    <>
      <div className='add-properties'>
        <h1 className='my-title'>Add Properties</h1>
      </div>
      <div className="propertybody">
        <div className="property-container">
          <div className="form-tabs">
            <div className="tab-buttons">
              <button
                type="button"
                className="tab-button"
                onClick={() => setPropertyType("Hotel")}
                style={{
                  background: propertyType === "Hotel" ? "darkcyan" : "#f0f0f0",
                  color: propertyType === "Hotel" ? "#fff" : "#1e2a44",
                  padding: "10px 20px",
                  borderRadius: "10px 0 0 10px",
                  border: "none",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Hotel
              </button>
              <button
                type="button"
                className="tab-button"
                onClick={() => setPropertyType('Banquet')}
                style={{
                  background: propertyType === 'Banquet' ? "darkcyan" : '#f0f0f0',
                  color: propertyType === 'Banquet' ? '#fff' : '#1e2a44',
                  padding: '10px 20px',
                  borderRadius: '0 10px 10px 0',
                  border: 'none',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                Banquet
              </button>
            </div>

            <div className="chain-container">
              <div className="chain-link">
                <div
                  className={`circle ${currentStep === 1 ? 'active' : ''}`}
                  onClick={() => goToStep(1)}
                  style={{ cursor: 'pointer' }}
                >
                  1
                </div>
                <div className={`chain chain-1 ${currentStep > 1 ? 'active' : ''}`}></div>
              </div>
              <div className="chain-link">
                <div
                  className={`circle ${currentStep === 2 ? 'active' : ''}`}
                  onClick={() => goToStep(2)}
                  style={{ cursor: 'pointer' }}
                >
                  2
                </div>
                <div className={`chain chain-2 ${currentStep > 2 ? 'active' : ''}`}></div>
              </div>
              <div className="chain-link">
                <div
                  className={`circle ${currentStep === 3 ? 'active' : ''}`}
                  onClick={() => goToStep(3)}
                  style={{ cursor: 'pointer' }}
                >
                  3
                </div>
              </div>
            </div>
          </div>

          <form className="property-form" onSubmit={handleSubmit}>
            {currentStep === 1 && (
              <div className="form-section">
                <h2>{propertyType} Basic Information</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label>Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter name" />
                    {renderFormError('name')}
                  </div>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Enter description" rows="3" />
                </div>
                <div className="form-group">
                  <label>Address *</label>
                  <textarea name="address" value={formData.address} onChange={handleChange} placeholder="Enter complete address" rows="2" />
                  {renderFormError('address')}
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Pin Code *</label>
                    <input type="text" name="pinCode" value={formData.pinCode} onChange={handleChange} placeholder="Enter pin code" />
                    {renderFormError('pinCode')}
                  </div>
                  <div className="form-group">
                    <label>City *</label>
                    <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="Enter city" />
                    {renderFormError('city')}
                  </div>
                  <div className="form-group">
                    <label>State *</label>
                    <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="Enter state" />
                    {renderFormError('state')}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>District ID *</label>
                    <input type="text" name="districtId" value={formData.districtId} onChange={handleChange} placeholder="Enter district ID" />
                    {renderFormError('districtId')}
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: '20px' }}>
                  <button
                    type="button"
                    onClick={() => setShowMap(!showMap)}
                    style={{
                      padding: '12px 24px',
                      backgroundColor: showMap ? '#dc3545' : '#007bff',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      marginBottom: '15px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <span>{showMap ? '🗺️ Hide Map' : '📍 Select Location on Map'}</span>
                  </button>

                  <GoogleMapLocationPicker
                    latitude={formData.latitude}
                    longitude={formData.longitude}
                    onLocationChange={handleLocationChange}
                    isVisible={showMap}
                  />

                  {(formData.latitude && formData.longitude) && (
                    <div style={{
                      marginTop: '10px',
                      padding: '12px',
                      backgroundColor: '#d1ecf1',
                      border: '1px solid #bee5eb',
                      borderRadius: '6px',
                      fontSize: '13px',
                      color: '#0c5460'
                    }}>
                      <strong>Selected Coordinates:</strong><br />
                      Latitude: {formData.latitude}<br />
                      Longitude: {formData.longitude}
                    </div>
                  )}

                  <div className="form-group">
                    <label>Latitude *</label>
                    <input type="number" name="latitude" value={formData.latitude} onChange={handleChange} placeholder="Enter latitude" step="any" />
                    {renderFormError('latitude')}
                  </div>
                  <div className="form-group">
                    <label>Longitude *</label>
                    <input type="number" name="longitude" value={formData.longitude} onChange={handleChange} placeholder="Enter longitude" step="any" />
                    {renderFormError('longitude')}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Contact Number *</label>
                    <input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleChange} placeholder="Enter contact number" />
                    {renderFormError('contactNumber')}
                  </div>
                  <div className="form-group">
                    <label>Alternate Contact</label>
                    <input type="tel" name="alternateContact" value={formData.alternateContact} onChange={handleChange} placeholder="Enter alternate contact" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Email *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter email" />
                    {renderFormError('email')}
                  </div>
                  <div className="form-group">
                    <label>Website</label>
                    <input type="url" name="website" value={formData.website} onChange={handleChange} placeholder="Enter website URL" />
                  </div>
                </div>
                {propertyType === 'Hotel' && (
                  <div className="form-row">
                    <div className="form-group">
                      <label>Type</label>
                      <select name="type" value={formData.type} onChange={handleChange}>
                        <option value="Hotel">Hotel</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Registration Number *</label>
                      <input type="text" name="registrationNumber" value={formData.registrationNumber} onChange={handleChange} placeholder="Enter registration number" />
                      {renderFormError('registrationNumber')}
                    </div>
                    <div className="form-group">
                      <label>GST Number</label>
                      <input type="text" name="gst" value={formData.gst} onChange={handleChange} placeholder="Enter GST number" />
                    </div>
                  </div>
                )}
                {propertyType === 'Banquet' && (
                  <div className="form-row">
                    <div className="form-group">
                      <label>GST Number *</label>
                      <input type="text" name="gstNumber" value={formData.gstNumber} onChange={handleChange} placeholder="Enter GST number" />
                      {renderFormError('gstNumber')}
                    </div>
                    <div className="form-group">
                      <label>Hall Type</label>
                      <select name="hallType" value={formData.hallType} onChange={handleChange}>
                        <option value="">Select type</option>
                        <option value="indoor">Indoor</option>
                        <option value="outdoor">Outdoor</option>
                        <option value="both">Both</option>
                      </select>
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label>Amenities</label>
                  <div
                    className="checkbox-grid"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                      gap: "10px",
                    }}
                  >
                    {amenityOptions.map((amenity) => (
                      <label
                        key={amenity}
                        style={{ display: "flex", alignItems: "center", gap: "8px" }}
                      >
                        <input
                          type="checkbox"
                          name="amenities"
                          value={amenity}
                          checked={formData.amenities.includes(amenity)}
                          onChange={handleChange}
                        />
                        <span>{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {currentStep === 2 && propertyType === 'Hotel' && (
              <div className="form-section">
                <h2>Hotel Capacity & Details</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label>Total Rooms *</label>
                    <input type="number" name="totalRooms" value={formData.totalRooms} onChange={handleChange} placeholder="Enter total rooms" min="1" />
                    {renderFormError('totalRooms')}
                  </div>
                  <div className="form-group">
                    <label>Total Beds *</label>
                    <input type="number" name="totalBeds" value={formData.totalBeds} onChange={handleChange} placeholder="Enter total beds" min="1" />
                    {renderFormError('totalBeds')}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Total Capacity</label>
                    <input type="number" name="totalCapacity" value={formData.totalCapacity} onChange={handleChange} placeholder="Enter total capacity" min="1" />
                  </div>
                  <div className="form-group">
                    <label>Occupied Space</label>
                    <input type="number" name="occupiedSpace" value={formData.occupiedSpace} onChange={handleChange} placeholder="Enter occupied space" min="0" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Monthly Collection</label>
                    <input type="number" name="monthlyCollection" value={formData.monthlyCollection} onChange={handleChange} placeholder="Enter monthly collection" min="0" step="0.01" />
                  </div>
                  <div className="form-group">
                    <label>Pending Dues</label>
                    <input type="number" name="pendingDues" value={formData.pendingDues} onChange={handleChange} placeholder="Enter pending dues" min="0" step="0.01" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Summer Price</label>
                    <input type="number" name="summerPrice" value={formData.summerPrice} onChange={handleChange} placeholder="Enter summer price" min="0" step="0.01" />
                  </div>
                  <div className="form-group">
                    <label>Winter Price</label>
                    <input type="number" name="winterPrice" value={formData.winterPrice} onChange={handleChange} placeholder="Enter winter price" min="0" step="0.01" />
                  </div>
                </div>
              </div>
            )}
            {currentStep === 2 && propertyType === 'Banquet' && (
              <div className="form-section">
                <h2>Banquet Hall Details</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label>Capacity *</label>
                    <input type="number" name="capacity" value={formData.capacity} onChange={handleChange} placeholder="Enter maximum capacity" min="1" />
                    {renderFormError('capacity')}
                  </div>
                  <div className="form-group">
                    <label>Price Per Event *</label>
                    <input type="number" name="pricePerEvent" value={formData.pricePerEvent} onChange={handleChange} placeholder="Enter base price per event" min="0" step="0.01" />
                    {renderFormError('pricePerEvent')}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Summer Price</label>
                    <input type="number" name="summerPrice" value={formData.summerPrice} onChange={handleChange} placeholder="Enter summer season price" min="0" step="0.01" />
                  </div>
                  <div className="form-group">
                    <label>Winter Price</label>
                    <input type="number" name="winterPrice" value={formData.winterPrice} onChange={handleChange} placeholder="Enter winter season price" min="0" step="0.01" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Parking Capacity</label>
                    <input type="number" name="parkingCapacity" value={formData.parkingCapacity} onChange={handleChange} placeholder="Enter parking capacity" min="0" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input
                        type="checkbox"
                        name="cateringAvailable"
                        checked={formData.cateringAvailable}
                        onChange={handleChange}
                        style={{ width: 'auto', margin: 0 }}
                      />
                      Catering Available
                    </label>
                  </div>
                  {formData.cateringAvailable && (
                    <div className="form-group">
                      <label>Price Per Plate</label>
                      <input
                        type="number"
                        name="pricePerPlate"
                        value={formData.pricePerPlate}
                        onChange={handleChange}
                        placeholder="Enter price per plate"
                        min="0"
                        step="0.01"
                      />
                    </div>
                  )}
                </div>
                <div className="form-group">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input type="checkbox" name="decorationAvailable" checked={formData.decorationAvailable} onChange={handleChange} style={{ width: 'auto', margin: 0 }} />
                    Decoration Services Available
                  </label>
                </div>
                <div className="form-group">
                  <label>Event Types * (Select at least one)</label>
                  <div className="checkbox-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px' }}>
                    {eventTypeOptions.map((type) => (
                      <label key={type} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input type="checkbox" name="eventTypes" value={type} checked={formData.eventTypes.includes(type)} onChange={handleChange} />
                        <span style={{ textTransform: 'capitalize' }}>{type}</span>
                      </label>
                    ))}
                  </div>
                  {renderFormError('eventTypes')}
                </div>
                <div className="form-group">
                  <label>Catering Options * (Select at least one)</label>
                  <div className="checkbox-grid" style={{ display: 'flex', gap: '20px' }}>
                    {cateringOptionsList.map((option) => (
                      <label key={option} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input type="checkbox" name="cateringOptions" value={option} checked={formData.cateringOptions.includes(option)} onChange={handleChange} />
                        <span style={{ textTransform: 'capitalize' }}>{option.replace('-', ' ')}</span>
                      </label>
                    ))}
                  </div>
                  {renderFormError('cateringOptions')}
                </div>
              </div>
            )}
            {currentStep === 3 && (
              <div className="form-section">
                <h2>Upload Documents & Images</h2>
                <div className="form-group">
                  <label>Property Images</label>
                  <input type="file" name="images" onChange={handleChange} multiple accept="image/*" />
                  <small style={{ color: '#666', fontSize: '12px' }}>You can select multiple images. Supported formats: JPG, PNG, WebP</small>
                  {formData.images && formData.images.length > 0 && (
                    <div style={{ marginTop: '8px', color: '#007bff' }}>{formData.images.length} file(s) selected</div>
                  )}
                </div>
                {propertyType === 'Hotel' && (
                  <div className="form-group">
                    <label>Business License Documents</label>
                    <input type="file" name="businessLicense" onChange={handleChange} multiple accept=".pdf,image/*" />
                    <small style={{ color: '#666', fontSize: '12px' }}>Upload business license, registration documents, etc. Supported formats: PDF, JPG, PNG</small>
                    {formData.businessLicense && formData.businessLicense.length > 0 && (
                      <div style={{ marginTop: '8px', color: '#007bff' }}>{formData.businessLicense.length} file(s) selected</div>
                    )}
                  </div>
                )}
                <div className="form-summary" style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
                  <h3>Property Summary</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                    <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Name:</strong> {formData.name || 'Not provided'}</div>
                    <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Type:</strong> {propertyType} {propertyType === 'Hotel' ? `(${formData.type})` : ''}</div>
                    <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>City:</strong> {formData.city || 'Not provided'}</div>
                    <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Contact:</strong> {formData.contactNumber || 'Not provided'}</div>
                    {propertyType === 'Hotel' && (
                      <>
                        <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Total Rooms:</strong> {formData.totalRooms || 'Not provided'}</div>
                        <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Total Beds:</strong> {formData.totalBeds || 'Not provided'}</div>
                      </>
                    )}
                    {propertyType === 'Banquet' && (
                      <>
                        <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Capacity:</strong> {formData.capacity || 'Not provided'}</div>
                        <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Price Per Event:</strong> ₹{formData.pricePerEvent || 'Not provided'}</div>
                      </>
                    )}
                    <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Amenities:</strong> {formData.amenities.length} selected</div>
                    <div><strong style={{ color: "#008b8b", fontSize: "18px", textTransform: "uppercase", fontFamily: "Courier, monospace" }}>Location:</strong> {(formData.latitude && formData.longitude) ? `${formData.latitude}, ${formData.longitude}` : 'Not provided'}</div>
                  </div>
                </div>
              </div>
            )}
            <div className="form-navigation" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px', padding: '20px 0', borderTop: '1px solid #eee' }}>
              <div>
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    style={{
                      padding: '10px 20px',
                      backgroundColor: '#6c757d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    ← Back
                  </button>
                )}
              </div>
              <div>
                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    style={{
                      padding: '10px 20px',
                      backgroundColor: 'darkcyan',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      padding: '12px 30px',
                      backgroundColor: loading ? '#6c757d' : '#28a745',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      fontSize: '16px',
                      fontWeight: '600'
                    }}
                  >
                    {loading ? 'Saving...' : (propertyType === 'Hotel' && hotelId ? 'Update Hotel' : propertyType === 'Hotel' ? 'Create Hotel' : banquetId ? 'Update Banquet Hall' : 'Create Banquet Hall')}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddProperty;