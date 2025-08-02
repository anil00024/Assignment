import React, { useState, useEffect } from 'react';
import './App.css';

// Sample Hyderabad doctors data
const doctorsData = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    specialization: "Cardiologist",
    hospital: "Apollo Hospital, Jubilee Hills",
    experience: 15,
    rating: 4.8,
    consultationFee: 800,
    availability: "Available",
    phone: "+91 9876543210",
    email: "rajesh.kumar@apollo.com",
    qualifications: "MBBS, MD, DM (Cardiology)",
    languages: ["English", "Hindi", "Telugu"],
    nextSlot: "Today 3:00 PM"
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    specialization: "Dermatologist",
    hospital: "Care Hospital, Banjara Hills",
    experience: 12,
    rating: 4.9,
    consultationFee: 600,
    availability: "Available",
    phone: "+91 9876543211",
    email: "priya.sharma@care.com",
    qualifications: "MBBS, MD (Dermatology)",
    languages: ["English", "Hindi", "Telugu"],
    nextSlot: "Tomorrow 10:00 AM"
  },
  {
    id: 3,
    name: "Dr. Mohammed Ali",
    specialization: "Orthopedic Surgeon",
    hospital: "KIMS Hospital, Secunderabad",
    experience: 18,
    rating: 4.7,
    consultationFee: 1000,
    availability: "Busy",
    phone: "+91 9876543212",
    email: "mohammed.ali@kims.com",
    qualifications: "MBBS, MS (Orthopedics)",
    languages: ["English", "Urdu", "Telugu"],
    nextSlot: "Day after tomorrow 2:00 PM"
  },
  {
    id: 4,
    name: "Dr. Lakshmi Reddy",
    specialization: "Gynecologist",
    hospital: "Rainbow Children's Hospital",
    experience: 14,
    rating: 4.9,
    consultationFee: 700,
    availability: "Available",
    phone: "+91 9876543213",
    email: "lakshmi.reddy@rainbow.com",
    qualifications: "MBBS, MS (Obstetrics & Gynecology)",
    languages: ["English", "Telugu", "Tamil"],
    nextSlot: "Today 5:00 PM"
  },
  {
    id: 5,
    name: "Dr. Suresh Babu",
    specialization: "Neurologist",
    hospital: "Continental Hospital, Gachibowli",
    experience: 20,
    rating: 4.8,
    consultationFee: 1200,
    availability: "Available",
    phone: "+91 9876543214",
    email: "suresh.babu@continental.com",
    qualifications: "MBBS, MD, DM (Neurology)",
    languages: ["English", "Telugu", "Hindi"],
    nextSlot: "Tomorrow 11:00 AM"
  },
  {
    id: 6,
    name: "Dr. Kavitha Rao",
    specialization: "Pediatrician",
    hospital: "Star Hospital, Nanakramguda",
    experience: 10,
    rating: 4.6,
    consultationFee: 500,
    availability: "Available",
    phone: "+91 9876543215",
    email: "kavitha.rao@star.com",
    qualifications: "MBBS, MD (Pediatrics)",
    languages: ["English", "Telugu", "Kannada"],
    nextSlot: "Today 4:00 PM"
  },
  {
    id: 7,
    name: "Dr. Ramesh Gupta",
    specialization: "Gastroenterologist",
    hospital: "Yashoda Hospital, Malakpet",
    experience: 16,
    rating: 4.7,
    consultationFee: 900,
    availability: "Offline",
    phone: "+91 9876543216",
    email: "ramesh.gupta@yashoda.com",
    qualifications: "MBBS, MD, DM (Gastroenterology)",
    languages: ["English", "Hindi", "Telugu"],
    nextSlot: "Next week Monday 9:00 AM"
  },
  {
    id: 8,
    name: "Dr. Meera Joshi",
    specialization: "Ophthalmologist",
    hospital: "L V Prasad Eye Institute",
    experience: 13,
    rating: 4.9,
    consultationFee: 650,
    availability: "Available",
    phone: "+91 9876543217",
    email: "meera.joshi@lvpei.com",
    qualifications: "MBBS, MS (Ophthalmology)",
    languages: ["English", "Hindi", "Marathi"],
    nextSlot: "Tomorrow 9:30 AM"
  }
];

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecialization, setFilterSpecialization] = useState('all');
  const [filteredDoctors, setFilteredDoctors] = useState(doctorsData);
  const [bookingForm, setBookingForm] = useState({
    patientName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    symptoms: ''
  });
  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);

  // Filter doctors based on search and specialization
  useEffect(() => {
    let filtered = doctorsData;

    if (searchTerm) {
      filtered = filtered.filter(doctor =>
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.hospital.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterSpecialization !== 'all') {
      filtered = filtered.filter(doctor =>
        doctor.specialization.toLowerCase() === filterSpecialization.toLowerCase()
      );
    }

    setFilteredDoctors(filtered);
  }, [searchTerm, filterSpecialization]);

  const handleDoctorClick = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentView('profile');
    setIsBookingConfirmed(false);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setIsBookingConfirmed(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setBookingForm({
        patientName: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        symptoms: ''
      });
    }, 3000);
  };

  const handleInputChange = (e) => {
    setBookingForm({
      ...bookingForm,
      [e.target.name]: e.target.value
    });
  };

  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'available':
        return 'status-available';
      case 'busy':
        return 'status-busy';
      case 'offline':
        return 'status-offline';
      default:
        return 'status-available';
    }
  };

  const getSpecializations = () => {
    const specs = [...new Set(doctorsData.map(doctor => doctor.specialization))];
    return specs;
  };

  const renderHeader = () => (
    <header className="header">
      <div className="header-content">
        <div className="logo">HealthCare Pro</div>
        <nav className="nav-buttons">
          <button 
            className="btn btn-secondary"
            onClick={() => setCurrentView('landing')}
          >
            Home
          </button>
          <button className="btn btn-primary">
            Emergency: 108
          </button>
        </nav>
      </div>
    </header>
  );

  const renderLandingPage = () => (
    <div className="main-container fade-in">
      <section className="hero-section">
        <h1>Find & Book Appointments with Top Doctors in Hyderabad</h1>
        <p>
          Connect with experienced healthcare professionals across various specializations. 
          Book your appointment today and prioritize your health.
        </p>
      </section>

      <section className="search-section">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search doctors, specializations, or hospitals..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="filter-select"
            value={filterSpecialization}
            onChange={(e) => setFilterSpecialization(e.target.value)}
          >
            <option value="all">All Specializations</option>
            {getSpecializations().map(spec => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="doctors-section">
        <div className="doctors-grid">
          {filteredDoctors.map(doctor => (
            <div 
              key={doctor.id} 
              className="doctor-card slide-in"
              onClick={() => handleDoctorClick(doctor)}
            >
              <div className="doctor-image">
                {doctor.name.split(' ').map(n => n[0]).join('')}
              </div>
              
              <h3 className="doctor-name">{doctor.name}</h3>
              <p className="doctor-specialization">{doctor.specialization}</p>
              
              <div className="doctor-details">
                <div className="doctor-detail">
                  🏥 {doctor.hospital}
                </div>
                <div className="doctor-detail">
                  💼 {doctor.experience} years experience
                </div>
                <div className="doctor-detail">
                  ⭐ {doctor.rating}/5.0 rating
                </div>
                <div className="doctor-detail">
                  💰 ₹{doctor.consultationFee} consultation
                </div>
                <div className="doctor-detail">
                  🕒 Next: {doctor.nextSlot}
                </div>
              </div>
              
              <span className={`status-badge ${getStatusBadgeClass(doctor.availability)}`}>
                {doctor.availability}
              </span>
              
              <button className="btn btn-primary" style={{width: '100%'}}>
                View Profile & Book
              </button>
            </div>
          ))}
        </div>
        
        {filteredDoctors.length === 0 && (
          <div style={{textAlign: 'center', color: 'white', fontSize: '1.2rem', marginTop: '2rem'}}>
            No doctors found matching your search criteria.
          </div>
        )}
      </section>
    </div>
  );

  const renderDoctorProfile = () => (
    <div className="modal-overlay" onClick={(e) => {
      if (e.target === e.currentTarget) {
        setCurrentView('landing');
      }
    }}>
      <div className="modal-content">
        <div className="modal-header">
          <div></div>
          <button 
            className="close-button"
            onClick={() => setCurrentView('landing')}
          >
            ×
          </button>
        </div>
        
        <div className="modal-body">
          <div className="doctor-profile-header">
            <div className="doctor-profile-image">
              {selectedDoctor.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="doctor-profile-info">
              <h2>{selectedDoctor.name}</h2>
              <p className="specialization">{selectedDoctor.specialization}</p>
              <span className={`status-badge ${getStatusBadgeClass(selectedDoctor.availability)}`}>
                {selectedDoctor.availability}
              </span>
            </div>
          </div>

          <div className="info-grid">
            <div className="info-item">
              <h4>Experience</h4>
              <p>{selectedDoctor.experience} Years</p>
            </div>
            <div className="info-item">
              <h4>Rating</h4>
              <p>⭐ {selectedDoctor.rating}/5.0</p>
            </div>
            <div className="info-item">
              <h4>Consultation Fee</h4>
              <p>₹{selectedDoctor.consultationFee}</p>
            </div>
            <div className="info-item">
              <h4>Next Available</h4>
              <p>{selectedDoctor.nextSlot}</p>
            </div>
          </div>

          <div className="info-grid">
            <div className="info-item">
              <h4>Hospital</h4>
              <p>{selectedDoctor.hospital}</p>
            </div>
            <div className="info-item">
              <h4>Phone</h4>
              <p>{selectedDoctor.phone}</p>
            </div>
            <div className="info-item">
              <h4>Email</h4>
              <p>{selectedDoctor.email}</p>
            </div>
            <div className="info-item">
              <h4>Languages</h4>
              <p>{selectedDoctor.languages.join(', ')}</p>
            </div>
          </div>

          <div className="info-item" style={{marginBottom: '2rem'}}>
            <h4>Qualifications</h4>
            <p>{selectedDoctor.qualifications}</p>
          </div>

          {selectedDoctor.availability === 'Available' && (
            <div className="booking-form">
              <h3>Book Appointment</h3>
              
              {isBookingConfirmed ? (
                <div className="confirmation-message">
                  <h4>✅ Appointment Booked Successfully!</h4>
                  <p>Your appointment with {selectedDoctor.name} has been confirmed.</p>
                  <p>You will receive a confirmation email shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit}>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Patient Name *</label>
                      <input
                        type="text"
                        name="patientName"
                        value={bookingForm.patientName}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter full name"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={bookingForm.email}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter email address"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={bookingForm.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="+91 XXXXXXXXXX"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Preferred Date *</label>
                      <input
                        type="date"
                        name="date"
                        value={bookingForm.date}
                        onChange={handleInputChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Preferred Time *</label>
                      <select
                        name="time"
                        value={bookingForm.time}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select time</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="09:30">09:30 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="10:30">10:30 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="11:30">11:30 AM</option>
                        <option value="14:00">02:00 PM</option>
                        <option value="14:30">02:30 PM</option>
                        <option value="15:00">03:00 PM</option>
                        <option value="15:30">03:30 PM</option>
                        <option value="16:00">04:00 PM</option>
                        <option value="16:30">04:30 PM</option>
                        <option value="17:00">05:00 PM</option>
                        <option value="17:30">05:30 PM</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Symptoms/Reason for Visit</label>
                    <input
                      type="text"
                      name="symptoms"
                      value={bookingForm.symptoms}
                      onChange={handleInputChange}
                      placeholder="Brief description of your concern (optional)"
                    />
                  </div>
                  
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    style={{width: '100%', marginTop: '1rem'}}
                  >
                    Confirm Booking (₹{selectedDoctor.consultationFee})
                  </button>
                </form>
              )}
            </div>
          )}
          
          {selectedDoctor.availability !== 'Available' && (
            <div className="booking-form">
              <h3>Appointment Booking</h3>
              <div style={{
                background: '#f8d7da',
                color: '#721c24',
                padding: '1rem',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <p>
                  This doctor is currently {selectedDoctor.availability.toLowerCase()}. 
                  {selectedDoctor.availability === 'Busy' && ' Please try booking for a later time slot.'}
                  {selectedDoctor.availability === 'Offline' && ' Please check back later or contact the hospital directly.'}
                </p>
                <p style={{marginTop: '0.5rem', fontWeight: 'bold'}}>
                  Next available slot: {selectedDoctor.nextSlot}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="App">
      {renderHeader()}
      
      {currentView === 'landing' && renderLandingPage()}
      {currentView === 'profile' && selectedDoctor && renderDoctorProfile()}
    </div>
  );
}

export default App;