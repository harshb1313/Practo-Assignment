
import DoctorCard from "../Components/DoctorCard";
import { Doctor } from "../Components/DoctorCard";

const SearchPage = async ({ searchParams }: {
    searchParams?: { location?: string; specialist?: string };
}) => {
    const location = (await searchParams)?.location || "";
    const specialist = (await searchParams)?.specialist || "";

    const res = await fetch(`http://localhost:5000/api/doctors?location=${location}&specialist=${specialist}`);
    const doctors = await res.json();

    return (
        <div className="px-6 py-8">
            <h1 className="text-2xl font-bold mb-4">Search Results</h1>

            {doctors.length === 0 ? (
                <p>No doctors found.</p>
            ) : (
                <div className="display-flex direction-col">
                    {doctors.map((doc: Doctor) => (
                        <DoctorCard key={doc._id} doctor={doc} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchPage;
