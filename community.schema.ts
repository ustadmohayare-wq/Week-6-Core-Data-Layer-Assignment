import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CommunityDocument = HydratedDocument<Community>;

@Schema({ timestamps: true })
export class Community {
  @Prop({ required: true, trim: true, minlength: 3, maxlength: 80 })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop({ trim: true, maxlength: 500 })
  description?: string;

  @Prop({
    required: true,
    enum: ['estate', 'school', 'cooperative', 'other'],
  })
  type: string;
}
export const CommunitySchema = SchemaFactory.createForClass(Community);
CommunitySchema.index({ slug: 1 }, { unique: true });
CommunitySchema.index({ name: 'text', description: 'text' });
