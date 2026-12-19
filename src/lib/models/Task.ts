import mongoose, { Schema, Document } from 'mongoose';

export interface ITask extends Document {
  rawInput: string;
  aiSummary: string;
  date: Date;
  category: string;
  impactScore: number;
  effortScore: number;
  projectIds: mongoose.Types.ObjectId[];
  skillIds: mongoose.Types.ObjectId[];
  collaboratorIds: mongoose.Types.ObjectId[];
  tags: string[];
  metadata: any;
  createdBy: mongoose.Types.ObjectId;
}

const TaskSchema = new Schema<ITask>({
  rawInput: { type: String, required: true },
  aiSummary: { type: String },
  date: { type: Date, default: Date.now },
  category: { type: String },
  impactScore: { type: Number, default: 0 },
  effortScore: { type: Number, default: 0 },
  projectIds: [{ type: Schema.Types.ObjectId, ref: 'Project' }],
  skillIds: [{ type: Schema.Types.ObjectId, ref: 'Skill' }],
  collaboratorIds: [{ type: Schema.Types.ObjectId, ref: 'Collaborator' }],
  tags: { type: [String], default: [] },
  metadata: { type: Schema.Types.Mixed },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

export default mongoose.models.Task || mongoose.model<ITask>('Task', TaskSchema);
