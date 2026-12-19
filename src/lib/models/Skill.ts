import mongoose, { Schema, Document } from 'mongoose';

export interface ISkill extends Document {
  name: string;
  category: string;
  frequency: number;
  growthScore: number;
  createdBy: mongoose.Types.ObjectId;
}

const SkillSchema = new Schema<ISkill>({
  name: { type: String, required: true },
  category: { type: String },
  frequency: { type: Number, default: 1 },
  growthScore: { type: Number, default: 0 },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
});

export default mongoose.models.Skill || mongoose.model<ISkill>('Skill', SkillSchema);
