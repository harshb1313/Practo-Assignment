import React from 'react'
import { Search, MapPin, User, ArrowRight } from "lucide-react";
import Form from 'next/form'
const SearchBar = ({ location, specialist }: { location: string; specialist: string }) => {
    return (
        <div className="flex flex-col md:flex-row gap-2">
  <Form action="/search" className="flex w-full items-center gap-2">
    {/* Location Input */}
    <div className="flex-1 relative">
      <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
      <input
        type="text"
        name="location"
        defaultValue={location}
        placeholder="Location"
        className="w-full pl-12 pr-4 py-3 text-gray-700 text-lg focus:outline-none rounded-md border border-gray-300"
      />
    </div>

    {/* Specialist Input */}
    <div className="flex-1 relative">
      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
      <input
        type="text"
        name="specialist"
        defaultValue={specialist}
        placeholder="Specialist"
        className="w-full pl-12 pr-4 py-3 text-gray-700 text-lg focus:outline-none rounded-md border border-gray-300"
      />
    </div>

    {/* Submit Button */}
    <button
      type="submit"
      className="px-4 py-3 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200"
    >
      <ArrowRight className="w-5 h-5" />
    </button>
  </Form>
</div>
    )
}

export default SearchBar
