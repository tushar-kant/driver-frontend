// import React, { useState, useEffect } from 'react';
// import DriverList from './DriverList'; // Import the DriverList component

// function Dashboard() {
//   const [userAddress, setUserAddress] = useState(null); // State for storing the entire user address

//   useEffect(() => {
//     // Request location access when the component mounts
//     const requestLocation = async () => {
//       if (navigator.geolocation) {
//         try {
//           const permissionStatus = await navigator.permissions.query({ name: 'geolocation' });
//           if (permissionStatus.state === 'granted') {
//             console.log('Location permission granted');
//             getLocation();
//           } else if (permissionStatus.state === 'prompt') {
//             console.log('Location permission prompt will be shown');
//             getLocation();
//           } else {
//             console.log('Location permission denied');
//             alert('Location access denied. Please enable location access in your browser settings.');
//             setUserAddress(null); // Handle denied permission
//           }
//         } catch (err) {
//           console.log('Error checking permissions:', err);
//         }
//       } else {
//         console.log('Geolocation is not supported by this browser.');
//         setUserAddress(null); // Fallback if geolocation is not supported
//       }
//     };

//     // Request location permissions and location
//     const getLocation = () => {
//       navigator.geolocation.getCurrentPosition(
//         async (position) => {
//           const { latitude, longitude } = position.coords;
//           console.log('Latitude:', latitude, 'Longitude:', longitude);
//           const address = await fetchAddressFromCoords(latitude, longitude);
//           setUserAddress(address); // Set the full address
//           console.log('User address:', address);
//         },
//         (error) => {
//           if (error.code === error.PERMISSION_DENIED) {
//             alert('Location access denied. Please enable location access in your browser settings.');
//           } else {
//             console.error('Error getting location:', error);
//           }
//           setUserAddress(null); // Handle error (maybe set a default address or fallback)
//         },
//         { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 } // Ensure the request is fresh
//       );
//     };

//     // Request location permission and geolocation
//     requestLocation();
//   }, []); // Empty dependency array means this effect runs only on component mount

//   const fetchAddressFromCoords = async (lat, lon) => {
//     const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`;

//     try {
//       const response = await fetch(url);
//       const data = await response.json();
      
//       if (data.address) {
//         return data.address; // Return the full address object
//       } else {
//         return { error: 'Address not found' }; // Return an error if the address is not found
//       }
//     } catch (error) {
//       console.error('Error fetching address:', error);
//       return { error: 'Error fetching address' }; // Handle the error if the API call fails
//     }
//   };

//   return (
//     <div className="container mx-auto p-1">
//       {/* Conditionally render DriverList if userAddress is set */}
//       {userAddress ? (
//         <DriverList userAddress={userAddress} /> // Pass the full address object as a prop to DriverList
//       ) : (
//         <p>Loading your location...</p>
//       )}
//     </div>
//   );
// }

// export default Dashboard;


import React, { useState, useEffect } from 'react';
import { Geolocation } from '@capacitor/geolocation';
import { Dialog } from '@capacitor/dialog';
import DriverList from './DriverList';

function Dashboard() {
  const [userAddress, setUserAddress] = useState(null);

  useEffect(() => {
    const requestLocation = async () => {
      try {
        const permission = await Geolocation.requestPermissions();

        // Check if location permissions are granted
        if (permission.location === 'granted') {
          console.log('Location permission granted');
          getLocation();
        } else {
          console.log('Location permission denied');
          await Dialog.alert({
            title: 'Location Access Denied',
            message: 'Please enable location access in your app settings.',
          });
          setUserAddress(null);
        }
      } catch (err) {
        console.error('Error requesting location permissions:', err);
      }
    };

    const getLocation = async () => {
      try {
        const position = await Geolocation.getCurrentPosition();

        if (!position) {
          await Dialog.alert({
            title: 'Location Services Disabled',
            message: 'Please enable location services on your device.',
          });
          setUserAddress(null);
          return;
        }

        const { latitude, longitude } = position.coords;
        console.log('Latitude:', latitude, 'Longitude:', longitude);
        
        const address = await fetchAddressFromCoords(latitude, longitude);
        setUserAddress(address);
        console.log('User address:', address);
      } catch (error) {
        console.error('Error getting location:', error);
        await Dialog.alert({
          title: 'Location Error',
          message: 'Unable to get location. Please make sure location services are enabled.',
        });
        setUserAddress(null);
      }
    };

    requestLocation();
  }, []);

  const fetchAddressFromCoords = async (lat, lon) => {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.address) {
        return data.address;
      } else {
        return { error: 'Address not found' };
      }
    } catch (error) {
      console.error('Error fetching address:', error);
      return { error: 'Error fetching address' };
    }
  };

  return (
    <div className="container mx-auto p-1">
      {userAddress ? (
        <DriverList userAddress={userAddress} />
      ) : (
        <p>Loading your location...</p>
      )}
    </div>
  );
}

export default Dashboard;

