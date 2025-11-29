// src/cv/entities/cv.entity.ts
import { User } from '../../user/entities/user.entity';
import { Skill } from '../../skill/entities/skill.entity';

export class Cv {
  id: string;
  name: string;
  firstname: string;
  age: number;
  cin: string;
  job: string;
  path: string;
  user: User; // Relation Many-to-One avec User
  skills: Skill[]; // Relation Many-to-Many avec Skill

  constructor(
    id: string,
    name: string,
    firstname: string,
    age: number,
    cin: string,
    job: string,
    path: string,
    user: User,
    skills: Skill[] = []
  ) {
    this.id = id;
    this.name = name;
    this.firstname = firstname;
    this.age = age;
    this.cin = cin;
    this.job = job;
    this.path = path;
    this.user = user;
    this.skills = skills;
  }
}