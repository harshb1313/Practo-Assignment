import React from "react";
import SearchBar from "./Components/SearchBar";
import { Search, MapPin, User } from "lucide-react";

const  HeroSearchSection = async({ searchParams }: { searchParams: { location?: string; specialist?: string } }) => {
  const location = (await searchParams).location || "";
  const specialist = (await searchParams).specialist || "";
  return (
    <div className="min-h-screen bg-[url('/homepage.svg')] bg-no-repeat bg-center bg-cover h-64 w-full">
      

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4" style={{ backgroundImage: "url('/homepage.svg')" }}>
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 pt-4">
          Your home for health
        </h1>
        
        {/* Subheading */}
        <h2 className="text-2xl md:text-3xl text-white/90 mb-12 font-medium">
          Find and Book
        </h2>
        
        {/* Search Bar */}
        <div className="bg-white rounded-lg shadow-2xl p-2 max-w-3xl mx-auto mb-8">
          <SearchBar location={location} specialist={specialist}/>
        </div>
        
        {/* Popular Searches */}
        <div className="text-center">
          <p className="text-white/70 mb-4">Popular searches:</p>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm hover:bg-white/30 transition-colors cursor-pointer">
              Dermatologist
            </span>
            <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm hover:bg-white/30 transition-colors cursor-pointer">
              Pediatrician
            </span>
            <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm hover:bg-white/30 transition-colors cursor-pointer">
              Gynecologist/Obstetrician
            </span>
            <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm hover:bg-white/30 transition-colors cursor-pointer">
              Orthopedic
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSearchSection;