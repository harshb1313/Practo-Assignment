import { Router } from "express";

import doctorSchema from "../models/doctorSchema";

const router = Router();

// GET /api/doctors?location=Delhi&specialist=Dentist
router.get("/", async (req, res) => {
    const { location, specialist } = req.query;

    interface DoctorQuery {
        location?: RegExp;
        specialization?: RegExp;
    }
    const query: DoctorQuery = {};
    if (location) query.location = new RegExp(location as string, "i");
    if (specialist) query.specialization = new RegExp(specialist as string, "i");

    try {
        const doctors = await doctorSchema.find(query);
        res.json(doctors);
    } catch (err) {
        res.status(500).json({ message: "Error fetching doctors" });
    }
});

export default router;
