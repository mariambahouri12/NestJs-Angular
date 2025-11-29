// src/skill/schemas/skill.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type SkillDocument = Skill & Document;

@Schema({ timestamps: true })
export class Skill {
  @Prop({ required: true, unique: true })
  designation: string;

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'Cv' }], default: [] })
  cvIds: MongooseSchema.Types.ObjectId[];
}

export const SkillSchema = SchemaFactory.createForClass(Skill);