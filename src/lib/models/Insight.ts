import mongoose, { Schema, Document } from 'mongoose';

export interface IInsight extends Document {
  title: string;
  description: string;
  type: 'productivity' | 'skill' | 'project' | 'collaboration';
  confidence: number;
  createdAt: Date;
  createdBy: mongoose.Types.ObjectId;
}

const InsightSchema = new Schema<IInsight>({
  title: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ['productivity', 'skill', 'project', 'collaboration'] },
  confidence: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
});

export default mongoose.models.Insight || mongoose.model<IInsight>('Insight', InsightSchema);
