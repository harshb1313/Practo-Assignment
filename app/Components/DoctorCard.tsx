'use client';
import { FC } from 'react';
import { MapPin, Calendar, Phone, Star } from 'lucide-react';

export interface Doctor {
  _id: string;
  name: string;
  specialization: string;
  location: string;
  experience: number;
  rating: number;
  fees: number;
  available: boolean;
}

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: FC<DoctorCardProps> = ({ doctor }) => {
  // Generate a consistent rating percentage
  const ratingPercentage = Math.round(((doctor?.rating || 0) / 5) * 100);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Doctor Avatar */}
        <div className="relative flex-shrink-0 self-center sm:self-start">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl sm:text-2xl font-bold">
            {(doctor?.name || 'D').split(' ').map(n => n[0]).join('')}
          </div>

          {/* Practo-style Badge */}
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white text-xs px-3 py-1 rounded-full whitespace-nowrap text-center flex flex-col items-center justify-center">
            <span className="font-semibold">practo</span>
            <div className="text-xs hidden sm:block">{doctor?.specialization || 'General'}</div>
          </div>
        </div>

        {/* Doctor Details */}
        <div className="flex-1 min-w-0 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-2">
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-blue-500 hover:text-blue-600 cursor-pointer">
                {doctor?.name || 'Doctor'}
              </h3>
              <p className="text-gray-600 text-sm">{doctor?.specialization || 'General Medicine'}</p>
              <p className="text-gray-500 text-sm">{doctor?.experience || 0} years experience overall</p>
            </div>

            {/* Availability Badge */}
            {doctor?.available && (
              <div className="flex items-center justify-center sm:justify-start gap-1 text-green-600 text-sm bg-green-50 px-2 py-1 rounded mx-auto sm:mx-0 w-fit">
                <Calendar className="w-4 h-4" />
                <span className="font-medium">Available Today</span>
              </div>
            )}
          </div>

          {/* Location */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 text-gray-600 text-sm mb-2 justify-center sm:justify-start">
            <div className="flex items-center gap-1 justify-center sm:justify-start">
              <MapPin className="w-4 h-4" />
              <span className="font-medium">{doctor?.location || 'Location not specified'}</span>
            </div>
            <span className="mx-1 hidden sm:inline">•</span>
            <span className="text-center sm:text-left">Multiple Clinics Available</span>
          </div>

          {/* Consultation Fee */}
          <div className="text-gray-700 text-sm mb-3 text-center sm:text-left">
            <span className="font-semibold">₹{doctor?.fees || 0}</span> Consultation fee at clinic
          </div>

          {/* Rating and Reviews */}
          <div className=" p-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              {/* Left Section: Rating + Patient Stories */}
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                <div className="flex items-center gap-1 bg-green-500 text-white px-2 py-1 rounded text-sm">
                  <Star className="w-3 h-3 fill-current" />
                  <span className="font-semibold">{ratingPercentage}%</span>
                </div>
                <div className="text-gray-600 text-sm underline cursor-pointer hover:text-blue-600 text-center">
                  {Math.floor((doctor?.rating || 0) * 300)} Patient Stories
                </div>
              </div>

              {/* Right Section: Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto sm:justify-end">
                <button
                  disabled={!doctor?.available}
                  className={`px-4 sm:px-6 py-2 rounded-md font-medium transition-colors duration-200 flex-1 sm:flex-none ${doctor?.available
                    ? 'bg-blue-500 hover:bg-blue-600 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                >
                  <div className="text-sm sm:text-base">
                    {doctor?.available ? 'Book Clinic Visit' : 'Not Available'}
                  </div>
                  {doctor?.available && (
                    <div className="text-xs font-normal">No Booking Fee</div>
                  )}
                </button>

                {doctor?.available && (
                  <button className="border border-blue-500 text-blue-500 hover:bg-blue-50 px-3 sm:px-4 py-2 rounded-md font-medium transition-colors duration-200 flex items-center justify-center gap-2 text-sm sm:text-base">
                    <Phone className="w-4 h-4" />
                    <span className="hidden sm:inline">Contact Clinic</span>
                    <span className="sm:hidden">Contact</span>
                  </button>
                )}
              </div>
            </div>
          </div>


        </div>
      </div>
    </div>
  );
};

export default DoctorCard;