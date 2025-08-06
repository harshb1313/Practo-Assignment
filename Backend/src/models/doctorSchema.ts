import mongoose from "mongoose";

export interface IDoctor extends mongoose.Document {
  name: string;
  specialization: string;
  location: string;
  experience: number;
  rating: number;
  fees: number;
  available: boolean;
}

const doctorSchema = new mongoose.Schema<IDoctor>({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  location: { type: String, required: true },
  experience: { type: Number, required: true },
  rating: { type: Number, required: true },
  fees: { type: Number, required: true },
  available: { type: Boolean, default: true },
});

export default mongoose.model<IDoctor>("Doctor", doctorSchema);
