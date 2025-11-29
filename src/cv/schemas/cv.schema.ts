// src/cv/schemas/cv.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type CvDocument = Cv & Document;

@Schema({ timestamps: true })
export class Cv {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  firstname: string;

  @Prop({ required: true })
  age: number;

  @Prop({ required: true, unique: true })
  cin: string;

  @Prop({ required: true })
  job: string;

  @Prop({ required: true })
  path: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  user: MongooseSchema.Types.ObjectId;

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'Skill' }], default: [] })
  skills: MongooseSchema.Types.ObjectId[];
}

export const CvSchema = SchemaFactory.createForClass(Cv);