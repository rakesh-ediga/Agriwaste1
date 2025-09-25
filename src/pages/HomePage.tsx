import React, { useState, useCallback } from "react";
import { Search, MapPin, Clock, Users } from "lucide-react";

interface SearchResult {
  id: string;
  name: string;
  type: "restaurant" | "shop" | "hotel";
  location: {
    address: string;
    coordinates: [number, number];
    city: string;
  };
  phone: string;
  listingsCount: number;
  averageRating: number;
  distance?: number;
}

const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

  const handleSearch = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsLoading(true);

    try {
      let userLocation = location;
      if (!userLocation) {
        try {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000, enableHighAccuracy: false });
          });
          userLocation = { lat: position.coords.latitude, lng: position.coords.longitude };
          setLocation(userLocation);
        } catch {
          userLocation = { lat: 40.7128, lng: -74.006 }; // default NYC
        }
      }

      const params = new URLSearchParams({
        q: searchQuery,
        lat: userLocation.lat.toString(),
        lng: userLocation.lng.toString(),
        radius: "10",
        type: "seller",
      });

      const response = await fetch(`/api/search?${params}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error(`Search failed: ${response.statusText}`);
      const data = await response.json();
      setSearchResults(data.results || []);
    } catch {
    
      setSearchResults([
        {
          id: "1",
          name: "Green Valley Restaurant",
          type: "restaurant",
          location: { address: "123 Main St, Downtown", coordinates: [40.7589, -73.9851], city: "New York" },
          phone: "+1-555-0123",
          listingsCount: 12,
          averageRating: 4.5,
          distance: 2.3,
        },
        {
          id: "2",
          name: "Fresh Market Grocery",
          type: "shop",
          location: { address: "456 Oak Ave, Midtown", coordinates: [40.7505, -73.9934], city: "New York" },
          phone: "+1-555-0456",
          listingsCount: 8,
          averageRating: 4.2,
          distance: 1.7,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery, location]);

  return (
    <div className="min-h-screen font-sans">
      {/* Hero Section */}
      <div
        className="relative h-[600px] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1562967916-eb82221dfb3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative max-w-4xl px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Reduce Food Waste, <span className="text-emerald-400">Feed Communities</span>
          </h1>
          <p className="text-lg md:text-xl mb-12">
            Connect restaurants, shops, and hotels with buyers to reduce food waste and support sustainable communities through AI-powered solutions.
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-black-400" />
              </div>
              <input
  type="text"
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  placeholder="Search restaurants and locations..."
  className="block w-full pl-12 pr-24 py-4 text-lg rounded-xl text-black placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent bg-white bg-opacity-90"
/>
              <button
                type="submit"
                disabled={isLoading || !searchQuery.trim()}
                className="absolute inset-y-0 right-0 px-6 py-2 m-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition"
              >
                {isLoading ? "Searching..." : "Search"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div
          className="max-w-6xl mx-auto py-16 px-6 rounded-3xl"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1604908177526-03e6238a6817?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="bg-black bg-opacity-40 p-8 rounded-3xl">
            <h2 className="text-2xl md:text-3xl font-semibold text-black mb-8 text-left">
              Search Results ({searchResults.length})
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {searchResults.map((result) => (
                <div
                  key={result.id}
                  className="bg-white bg-opacity-90 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg md:text-xl font-semibold text-slate-800">{result.name}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        result.type === "restaurant"
                          ? "bg-orange-100 text-orange-700"
                          : result.type === "shop"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {result.type.charAt(0).toUpperCase() + result.type.slice(1)}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-slate-400" />
                      <span>{result.location.address}</span>
                      {result.distance && (
                        <span className="ml-auto text-emerald-500 font-medium">{result.distance} km away</span>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2 text-slate-400" />
                        <span>{result.listingsCount} active listings</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-amber-500">★</span>
                        <span className="ml-1">{result.averageRating}</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full mt-4 bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition-colors duration-300 font-medium">
                    View Listings
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Smart Solutions for Food Waste</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our AI-powered platform helps reduce waste through intelligent prediction, community connections, and actionable insights.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Expiry Prediction</h3>
              <p className="text-slate-600">AI predicts when food will spoil and sends timely alerts to prevent waste</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Location-Based Matching</h3>
              <p className="text-slate-600">Connect nearby sellers and buyers to minimize transport and maximize freshness</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Community Impact</h3>
              <p className="text-slate-600">Enable bulk purchases and donations to reduce waste at scale</p>
            </div>
          </div>
        </div>
      </div>

      {/* Restaurants & Catering Section */}
      <div className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-12">Partner Restaurants & Catering</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Green Valley Restaurant",
                img: "https://img.freepik.com/free-photo/top-view-delicious-food_23-2148723456.jpg",
                desc: "Serving fresh meals daily and donating surplus food to communities.",
              },
              {
                name: "Urban Feast Catering",
                img: "https://img.freepik.com/free-photo/catering-food-table_23-2147698765.jpg",
                desc: "Eco-friendly catering service focusing on zero-waste events.",
              },
              {
                name: "Farm-to-Table Kitchen",
                img: "https://img.freepik.com/free-photo/fresh-organic-food_23-2148356789.jpg",
                desc: "Bringing organic produce directly from farms to your plate.",
              },
            ].map((r, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden">
                <img src={r.img} alt={r.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-green-800 mb-2">{r.name}</h3>
                  <p className="text-slate-600 mb-4">{r.desc}</p>
                  <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition">Explore More</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
