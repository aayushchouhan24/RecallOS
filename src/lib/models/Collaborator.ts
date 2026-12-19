import mongoose, { Schema, Document } from 'mongoose';

export interface ICollaborator extends Document {
  name: string;
  relation: string;
  interactionCount: number;
  createdBy: mongoose.Types.ObjectId;
}

const CollaboratorSchema = new Schema<ICollaborator>({
  name: { type: String, required: true },
  relation: { type: String },
  interactionCount: { type: Number, default: 1 },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
});

export default mongoose.models.Collaborator || mongoose.model<ICollaborator>('Collaborator', CollaboratorSchema);
