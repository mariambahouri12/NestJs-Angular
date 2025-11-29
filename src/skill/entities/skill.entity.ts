// src/skill/entities/skill.entity.ts
export class Skill {
  id: string;
  designation: string;
  cvIds?: string[]; // Stocker seulement les IDs des CVs

  constructor(id: string, designation: string, cvIds: string[] = []) {
    this.id = id;
    this.designation = designation;
    this.cvIds = cvIds;
  }
}