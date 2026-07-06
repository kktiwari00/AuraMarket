import React, { useState } from 'react';
import { MapPin, Loader2, Navigation } from 'lucide-react';

export default function LocationFetcher({ address, setAddress }) {
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [error, setError] = useState(null);

  const fetchLocation = () => {
    setLoading(true);
    setStatusText('Pinging GPS...');
    setError(null);
    
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        console.log(`GPS Location: Lat: ${latitude}, Lon: ${longitude}, Acc: ${accuracy} meters`);
        
        setStatusText('Decoding coordinates...');
        try {
          // Query OSM Nominatim reverse geocoding with high zoom for exact street details
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
          );
          if (!response.ok) throw new Error("Failed to resolve address");
          
          const data = await response.json();
          const addr = data.address;
          
          let compiledAddress = '';
          if (addr) {
            const street = addr.road || addr.suburb || addr.neighbourhood || '';
            const city = addr.city || addr.town || addr.village || addr.county || '';
            const state = addr.state || '';
            const postcode = addr.postcode || '';
            const country = addr.country || '';
            
            compiledAddress = [
              street,
              city,
              state,
              postcode
            ].filter(Boolean).join(', ');
          }
          
          const finalAddress = compiledAddress || data.display_name || `Lat: ${latitude.toFixed(5)}, Lon: ${longitude.toFixed(5)}`;
          setAddress(finalAddress);
        } catch (err) {
          console.error(err);
          setAddress(`Exact Coordinates: ${latitude.toFixed(5)}, ${longitude.toFixed(5)} (±${Math.round(accuracy)}m)`);
        } finally {
          setLoading(false);
          setStatusText('');
        }
      },
      (err) => {
        console.error(err);
        setError("GPS access denied.");
        setAddress("Connaught Place, New Delhi, Delhi 110001, India");
        setLoading(false);
        setStatusText('');
      },
      { 
        enableHighAccuracy: true, // Force high-accuracy GPS tracking
        timeout: 10000, 
        maximumAge: 0 
      }
    );
  };

  return (
    <div className="relative flex items-center gap-2.5 text-xs md:text-sm max-w-[160px] sm:max-w-xs md:max-w-md">
      <div className="p-2 bg-primary-50 dark:bg-primary-950/40 rounded-xl transition-all duration-200">
        <MapPin className="h-4 w-4 text-primary-500 shrink-0" />
      </div>
      <div className="flex flex-col text-left overflow-hidden">
        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
          {loading ? statusText : "Deliver To"}
        </span>
        <span className="truncate text-slate-700 dark:text-slate-200 font-bold transition-all duration-300">
          {address || "Locate Me..."}
        </span>
      </div>
      <button
        onClick={fetchLocation}
        disabled={loading}
        className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-all duration-200 cursor-pointer active:scale-90"
        title="Track exact location"
      >
        {loading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-primary-500" />
        ) : (
          <Navigation className="h-3.5 w-3.5 hover:text-primary-500 transition-colors" />
        )}
      </button>
      {error && (
        <span className="text-[9px] text-red-500 absolute -bottom-4.5 left-0 truncate max-w-[130px] font-semibold">
          {error}
        </span>
      )}
    </div>
  );
}
