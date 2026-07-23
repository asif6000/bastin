import { useState, useEffect, useCallback } from 'react';
import * as Location from 'expo-location';
import { LocationCoords } from '../types';

export const useLocation = () => {
  const [location, setLocation] = useState<LocationCoords | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    try {
      const { status: foregroundStatus } =
        await Location.requestForegroundPermissionsAsync();
      if (foregroundStatus !== 'granted') {
        setErrorMsg('Location permission denied');
        return false;
      }

      return true;
    } catch {
      setErrorMsg('Failed to request location permission');
      return false;
    }
  }, []);

  const getCurrentLocation = useCallback(async () => {
    setIsLoading(true);
    try {
      const hasPermission = await requestPermission();
      if (!hasPermission) {
        setIsLoading(false);
        return null;
      }

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coords: LocationCoords = {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      };

      setLocation(coords);
      setErrorMsg(null);
      return coords;
    } catch {
      setErrorMsg('Could not get current location');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [requestPermission]);

  const watchLocation = useCallback(
    (callback: (coords: LocationCoords) => void) => {
      let subscriber: Location.LocationSubscription | null = null;
      (async () => {
        const hasPermission = await requestPermission();
        if (!hasPermission) return;
        subscriber = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.BestForNavigation,
            timeInterval: 5000,
            distanceInterval: 10,
          },
          (loc) => {
            const coords: LocationCoords = {
              latitude: loc.coords.latitude,
              longitude: loc.coords.longitude,
            };
            setLocation(coords);
            callback(coords);
          }
        );
      })();

      return () => {
        subscriber?.remove();
      };
    },
    [requestPermission]
  );

  const getAddressFromCoords = useCallback(
    async (coords: LocationCoords): Promise<string | null> => {
      try {
        const results = await Location.reverseGeocodeAsync({
          latitude: coords.latitude,
          longitude: coords.longitude,
        });
        if (results.length > 0) {
          const { street, city, region, postalCode } = results[0];
          return [street, city, region, postalCode].filter(Boolean).join(', ');
        }
        return null;
      } catch {
        return null;
      }
    },
    []
  );

  useEffect(() => {
    getCurrentLocation();
  }, [getCurrentLocation]);

  return {
    location,
    errorMsg,
    isLoading,
    getCurrentLocation,
    watchLocation,
    getAddressFromCoords,
    requestPermission,
  };
};