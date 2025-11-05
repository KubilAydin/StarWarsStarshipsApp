import React, { useState, useEffect } from "react";
import { ChevronLeft } from "lucide-react";
import "./App.css";

export default function StarWarsStarships() {
  const [starships, setStarships] = useState([]);
  const [filteredStarships, setFilteredStarships] = useState([]);
  const [selectedStarship, setSelectedStarship] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [nextPage, setNextPage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
    // Sayfa ilk yüklendiğinde API'den veri çek
  useEffect(() => {
    fetchStarships("https://swapi.dev/api/starships/");
  }, []);
  // Arama terimi değiştiğinde filtreleme yap
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredStarships(starships);
    } else {
      const filtered = starships.filter(
        (ship) =>
          ship.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ship.model.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredStarships(filtered);
    }
  }, [searchTerm, starships]);
  // API'den yıldız gemilerini çek
  const fetchStarships = async (url) => {
    setLoading(true);
    try {
      const response = await fetch(url);
      const data = await response.json();
      setStarships((prev) => [...prev, ...data.results]);
      setNextPage(data.next);
    } catch (error) {
      console.error("Yıldız gemileri yüklenirken hata oluştu:", error);
    } finally {
      setLoading(false);
      setInitialLoading(false);
    }
  };
  // "Load More" butonuna basıldığında sonraki sayfayı yükle
  const loadMore = () => {
    if (nextPage) {
      fetchStarships(nextPage);
    }
  };
  // "Filter" butonuna basıldığında arama kutusunu temizle
  const handleFilter = () => {
    setSearchTerm('');
  };
  // İlk yükleme ekranı
  if (initialLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-yellow-400 text-xl font-bold">Loading...</p>
        </div>
      </div>
    );
  }
  // Detay sayfası - Bir gemi seçiliyse göster
  if (selectedStarship) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-800 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Geri dön butonu */}
          <button
            onClick={() => setSelectedStarship(null)}
            className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 mb-6 transition-colors font-bold"
          >
            <ChevronLeft className="w-6 h-6" />
            <span>Back to List</span>
          </button>
          {/* Detay kartı */}
          <div className="bg-gray-900 bg-opacity-80 rounded-2xl shadow-2xl overflow-hidden border-2 border-yellow-500">
            <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 p-6">
              {/* Başlık bölümü */}
              <h1 className="text-4xl font-bold text-gray-900">
                {selectedStarship.name}
              </h1>
            </div>
            {/* Detay bilgileri */}
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DetailItem label="Model" value={selectedStarship.model} />
                <DetailItem
                  label="Manufacturer"
                  value={selectedStarship.manufacturer}
                />
                <DetailItem
                  label="Passengers"
                  value={selectedStarship.passengers}
                />
                <DetailItem
                  label="Max Atmosphering Speed"
                  value={selectedStarship.max_atmosphering_speed}
                />
                <DetailItem label="Crew" value={selectedStarship.crew} />
                <DetailItem
                  label="Cargo Capacity"
                  value={selectedStarship.cargo_capacity}
                />
                <DetailItem
                  label="Hyperdrive Rating"
                  value={selectedStarship.hyperdrive_rating}
                />
                <DetailItem label="Length" value={selectedStarship.length} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  // Ana sayfa - Gemi listesi
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-800 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Star Wars logosu */}
        <div className="text-center mb-8">
          <h1
            className="text-5xl md:text-7xl font-bold mb-2"
            style={{
              fontFamily: "Impact, sans-serif",
              color: "#FFD700",
              textShadow: "0 0 20px rgba(255, 215, 0, 0.5), 3px 3px 0 #000",
              letterSpacing: "0.1em",
            }}
          >
            STAR WARS
          </h1>
        </div>
        {/* Arama bölümü */}    
        <div className="flex flex-col md:flex-row gap-4 items-center justify-center mb-12 max-w-3xl mx-auto">
          <label className="text-gray-300 text-lg font-semibold whitespace-nowrap">
            {/* Arama kutusu */}
            Name / Model
          </label>
          <input
            type="text"
            placeholder="Name / Model"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-6 py-3 bg-gray-800 text-white rounded-full border-2 border-red-900 focus:outline-none focus:border-red-700 transition-colors"
          />
          {/* Filter butonu - Aramayı temizler */}
          <button
            onClick={handleFilter}
            className="px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-full transition-colors"
          >
            Clear
          </button>
        </div>
        {/* Yıldız gemileri grid */}    
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
          {filteredStarships.map((starship, index) => (
            <div
              key={index}
              onClick={() => setSelectedStarship(starship)}
              className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl border border-gray-700 hover:border-yellow-500"
            >
              {/* Gemi görseli */}
              <div className="aspect-square bg-gradient-to-br from-gray-700 to-black p-4 flex items-center justify-center">
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/8/8d/A_screenshot_from_Star_Wars_Episode_IV_A_New_Hope_depicting_the_Millennium_Falcon.jpg"
                  alt={starship.name}
                  className="w-full h-full object-contain opacity-80"
                />
              </div>
              {/* Gemi bilgileri */}
              <div className="p-4 bg-gradient-to-b from-gray-800 to-gray-900">
                <h3 className="text-xl font-bold text-white mb-2 text-center">
                  {starship.name}
                </h3>
                <p className="text-sm text-gray-300 mb-1">
                  <span className="text-blue-400 font-semibold">Model:</span>{" "}
                  {starship.model}
                </p>
                <p className="text-sm text-gray-300">
                  <span className="text-blue-400 font-semibold">
                    Hyperdrive Rating:
                  </span>{" "}
                  {starship.hyperdrive_rating || "N/A"}
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* Sonuç bulunamadı mesajı */}
        {filteredStarships.length === 0 && !loading && (
          <div className="text-center text-gray-400 py-12">
            <p className="text-xl">No starships found matching your search.</p>
          </div>
        )}
        {/* Load More butonu - Sonraki sayfa varsa ve arama yoksa göster */}
        {nextPage && searchTerm === "" && (
          <div className="text-center mt-8">
            <button
              onClick={loadMore}
              disabled={loading}
              className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-4 px-12 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg shadow-lg"
            >
              {loading ? "Loading..." : "Load More"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
// Detay sayfasındaki bilgi kartı komponenti
function DetailItem({ label, value }) {
  return (
    <div className="bg-gray-800 bg-opacity-60 p-4 rounded-lg border border-yellow-500/30">
      <p className="text-blue-400 text-sm font-semibold mb-1">{label}</p>
      <p className="text-white text-lg">
        {value === "unknown" || value === "n/a" ? "Unknown" : value}
      </p>
    </div>
  );
}
