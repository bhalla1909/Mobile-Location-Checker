


import React, { useState, useEffect } from 'react';
import './App.css';

// Indian telecom circle data with coordinates for major cities
const telecomCircleData = {
  '70': { city: 'Jaipur', state: 'Rajasthan', circle: 'Rajasthan', operator: 'Jio', coords: { lat: 26.9124, lng: 75.7873 } },
  '80': { city: 'Bangalore', state: 'Karnataka', circle: 'Karnataka', operator: 'Airtel', coords: { lat: 12.9716, lng: 77.5946 } },
  '90': { city: 'Mumbai', state: 'Maharashtra', circle: 'Mumbai', operator: 'Vi', coords: { lat: 19.0760, lng: 72.8777 } },
  '95': { city: 'Chandigarh', state: 'Punjab', circle: 'Punjab', operator: 'Airtel', coords: { lat: 30.7333, lng: 76.7794 } },
  '97': { city: 'Lucknow', state: 'Uttar Pradesh', circle: 'UP West', operator: 'Jio', coords: { lat: 26.8467, lng: 80.9462 } },
  '98': { city: 'Bhopal', state: 'Madhya Pradesh', circle: 'Madhya Pradesh', operator: 'Vi', coords: { lat: 23.2599, lng: 77.4126 } },
  '99': { city: 'New Delhi', state: 'Delhi', circle: 'Delhi', operator: 'Airtel', coords: { lat: 28.6139, lng: 77.2090 } },
  '92': { city: 'Hyderabad', state: 'Telangana', circle: 'Andhra Pradesh', operator: 'Airtel', coords: { lat: 17.3850, lng: 78.4867 } },
  '93': { city: 'Bhubaneswar', state: 'Odisha', circle: 'Odisha', operator: 'Jio', coords: { lat: 20.2961, lng: 85.8245 } },
  '94': { city: 'Chennai', state: 'Tamil Nadu', circle: 'Tamil Nadu', operator: 'Airtel', coords: { lat: 13.0827, lng: 80.2707 } },
  '96': { city: 'Kochi', state: 'Kerala', circle: 'Kerala', operator: 'Jio', coords: { lat: 9.9312, lng: 76.2673 } },
  '78': { city: 'Kolkata', state: 'West Bengal', circle: 'Kolkata', operator: 'Jio', coords: { lat: 22.5726, lng: 88.3639 } },
  '79': { city: 'Ahmedabad', state: 'Gujarat', circle: 'Gujarat', operator: 'Vi', coords: { lat: 23.0225, lng: 72.5714 } },
  '85': { city: 'Patna', state: 'Bihar', circle: 'Bihar', operator: 'Airtel', coords: { lat: 25.5941, lng: 85.1376 } },
  '89': { city: 'Bhubaneswar', state: 'Odisha', circle: 'Odisha', operator: 'Vi', coords: { lat: 20.2961, lng: 85.8245 } },
  'default': { city: 'Unknown', state: '', circle: 'National', operator: 'Multiple', coords: { lat: 20.5937, lng: 78.9629 } } // Center of India
};

// Indian mobile number series by operator
const operatorSeries = {
  '9': ['Airtel', 'Jio', 'Vi'],
  '8': ['Airtel', 'Vi', 'BSNL'],
  '7': ['Jio', 'Airtel', 'Vi', 'BSNL'],
  '6': ['BSNL', 'Airtel']
};

function App() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [location, setLocation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [operator, setOperator] = useState('');

  // Validate Indian mobile number
  const validateIndianNumber = (number) => {
    const cleanedNumber = number.replace(/\D/g, '');
    
    // Check if number starts with +91 or 0 or nothing (10 digits)
    if (cleanedNumber.length === 10) {
      return cleanedNumber;
    } else if (cleanedNumber.length === 12 && cleanedNumber.startsWith('91')) {
      return cleanedNumber.substring(2);
    } else if (cleanedNumber.length === 11 && cleanedNumber.startsWith('0')) {
      return cleanedNumber.substring(1);
    }
    
    return null;
  };

  // Detect operator based on number series
  const detectOperator = (firstDigit) => {
    const operators = operatorSeries[firstDigit];
    if (operators && operators.length > 0) {
      const randomIndex = Math.floor(Math.random() * operators.length);
      return operators[randomIndex];
    }
    return 'Unknown Operator';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLocation(null);
    setOperator('');
    
    const validNumber = validateIndianNumber(phoneNumber);
    
    if (!validNumber) {
      setError('Please enter a valid 10-digit Indian mobile number');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay with realistic timing
    setTimeout(() => {
      // Extract first two digits for location detection
      const firstTwoDigits = validNumber.substring(0, 2);
      
      // Get location based on number series or default
      const detectedLocation = telecomCircleData[firstTwoDigits] || telecomCircleData['default'];
      setLocation(detectedLocation);
      
      // Detect operator based on first digit
      const firstDigit = validNumber.substring(0, 1);
      const detectedOperator = detectOperator(firstDigit);
      setOperator(detectedOperator);
      
      setIsLoading(false);
    }, 2500);
  };

  // Format phone number as user types
  const handlePhoneChange = (e) => {
    const input = e.target.value.replace(/\D/g, '').substring(0, 10);
    
    if (input.length <= 10) {
      let formattedInput = '';
      
      if (input.length > 0) {
        formattedInput = input;
        if (input.length > 5) {
          formattedInput = `${input.substring(0, 5)} ${input.substring(5)}`;
        }
        if (input.length > 3) {
          formattedInput = `${input.substring(0, 3)} ${input.substring(3)}`;
        }
      }
      
      setPhoneNumber(formattedInput);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header>
          <div className="logo">
            <h1>Mobile Location Tracker</h1>
            <div className="india-flag">
              <div className="flag-top"></div>
              <div className="flag-middle"></div>
              <div className="flag-bottom"></div>
            </div>
          </div>
          <p>Track any Indian mobile number's approximate location</p>
        </header>
        
        <div className="card">
          <form onSubmit={handleSubmit} className="form">
            <div className="input-group">
              <div className="country-code">+91</div>
              <input
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={phoneNumber}
                onChange={handlePhoneChange}
                disabled={isLoading}
                maxLength={12} // Account for spaces
              />
              <button type="submit" disabled={isLoading}>
                {isLoading ? 'Tracking...' : 'Track Now'}
              </button>
            </div>
            {error && <p className="error">{error}</p>}
          </form>
          
          {isLoading && (
            <div className="loading">
              <div className="scan-animation">
                <div className="radar"></div>
                <div className="scan-line"></div>
              </div>
              <p>Scanning telecom networks for location data...</p>
              <div className="progress-bar">
                <div className="progress"></div>
              </div>
            </div>
          )}
          
          {location && !isLoading && (
            <div className="result">
              <h2>Location Details</h2>
              
              <div className="result-grid">
                <div className="info-card">
                  <h3>Mobile Number</h3>
                  <p className="phone-result">+91 {phoneNumber}</p>
                </div>
                
                <div className="info-card">
                  <h3>Telecom Circle</h3>
                  <p>{location.circle}</p>
                </div>
                
                <div className="info-card">
                  <h3>Service Provider</h3>
                  <p>{operator}</p>
                </div>
                
                <div className="info-card">
                  <h3>Approximate Location</h3>
                  <p className="location-text">{location.city}, {location.state}</p>
                </div>
              </div>
              
              <div className="map-container">
                <div className="map-placeholder">
                  <div className="map-marker">
                    <div className="marker-pin"></div>
                    <div className="marker-circle"></div>
                  </div>
                  <p className="map-label">{location.city}, {location.state}</p>
                  <p className="map-disclaimer">Map would display here with API integration</p>
                </div>
              </div>
              
              <div className="location-details">
                <h3>Location Information</h3>
                <div className="detail-item">
                  <span className="label">Accuracy Radius:</span>
                  <span className="value">3-5 km</span>
                </div>
                <div className="detail-item">
                  <span className="label">Location Method:</span>
                  <span className="value">Cell Tower Triangulation</span>
                </div>
                <div className="detail-item">
                  <span className="label">Last Updated:</span>
                  <span className="value">{new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</span>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <footer>
          <p><strong>Disclaimer:</strong> This is a demonstration tool only. It does not actually track locations. Mobile number location tracking is regulated in India and requires proper authorization.</p>
          <p className="copyright">© {new Date().getFullYear()} Mobile Location Services • Privacy Policy</p>
        </footer>
      </div>
    </div>
  );
}

export default App;