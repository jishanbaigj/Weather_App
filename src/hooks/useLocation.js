import { useState } from "react";

function useLocation() {
  const [locationError, setLocationError] = useState("");

  const getCurrentLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        setLocationError("Geolocation is not supported.");
        reject();
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve(position.coords);
        },
        () => {
          setLocationError("Location permission denied.");
          reject();
        }
      );
    });
  };

  return {
    getCurrentLocation,
    locationError,
  };
}

export default useLocation;