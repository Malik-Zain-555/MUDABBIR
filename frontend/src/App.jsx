import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL;

function App() {
  const [surahs, setSurahs] = useState([]);
  const [allAyats, setAllAyats] = useState({});
  const [selectedSurahId, setSelectedSurahId] = useState(1);
  const [loading, setLoading] = useState(true);
  const [bismillah, setBismillah] = useState("");

  useEffect(() => {
    fetch(`${API}/api/all`)
      .then((res) => res.json())
      .then((data) => {
        setSurahs(data.surahs);
        setAllAyats(data.ayats);
        setBismillah(data.bismillah);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch Quran data:", err);
        setLoading(false);
      });
  }, []);

  // Get ayats for the currently selected Surah straight from memory (0ms)
  const currentAyats = allAyats[selectedSurahId] || [];

  return (
    <div className="bg-black text-white h-lvh">
      <h1 className="font-bold text-8xl text-center pt-5">Mudabbir</h1>

      <div className="flex justify-between gap-5 h-[80%] p-5">
        {/* Left Sidebar: Surah List */}
        <div className="left border-2 border-yellow-300 w-[20%] text-center h-full rounded-md p-2 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {loading ? (
            <p className="text-gray-400">Loading Surahs...</p>
          ) : (
            surahs.map((surah) => {
              const [id, nameArabic, nameEnglish] = surah;
              const isSelected = selectedSurahId === id;

              return (
                <p
                  key={id}
                  onClick={() => setSelectedSurahId(id)}
                  className={`p-2 my-1 rounded cursor-pointer transition ${
                    isSelected
                      ? "bg-amber-50 text-black font-bold"
                      : "hover:bg-amber-50 hover:text-black"
                  }`}
                >
                  {id}. {nameEnglish} ({nameArabic})
                </p>
              );
            })
          )}
        </div>

        {/* Right Box: Arabic Ayats */}
        <div
          dir="rtl"
          className="right border-2 border-red-500 w-full h-full rounded-md p-6 overflow-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {loading ? (
            <p dir="ltr" className="text-gray-400">Loading Quran...</p>
          ) : (
              <div className="space-y-4 text-3xl leading-loose font-serif">
                {selectedSurahId !== 9 && bismillah && (
                  <p className="text-center text-yellow-400 pb-3">{bismillah}</p>
                )}
                {currentAyats.map(([number, text]) => (
                  <p key={number} className="border-b border-gray-800 pb-3">
                    {text}{" "}
                    <span className="text-yellow-400 text-xl">﴿{number}﴾</span>
                  </p>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
