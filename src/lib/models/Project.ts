import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  name: string;
  description: string;
  aiSummary: string;
  status: 'active' | 'completed' | 'on-hold';
  technologies: string[];
  collaborators: mongoose.Types.ObjectId[];
  timeline: {
    start: Date;
    end?: Date;
  };
  createdBy: mongoose.Types.ObjectId;
}

const ProjectSchema = new Schema<IProject>({
  name: { type: String, required: true },
  description: { type: String },
  aiSummary: { type: String },
  status: { type: String, enum: ['active', 'completed', 'on-hold'], default: 'active' },
  technologies: { type: [String], default: [] },
  collaborators: [{ type: Schema.Types.ObjectId, ref: 'Collaborator' }],
  timeline: {
    start: { type: Date, default: Date.now },
    end: { type: Date },
  },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
});

export default mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
