// src/user/entities/user.entity.ts
export class User {
  id: string;
  username: string;
  email: string;
  password: string;
  cvIds?: string[]; // Stocker seulement les IDs des CVs pour éviter les dépendances circulaires

  constructor(
    id: string,
    username: string,
    email: string,
    password: string,
    cvIds: string[] = []
  ) {
    this.id = id;
    this.username = username;
    this.email = email;
    this.password = password;
    this.cvIds = cvIds;
  }
}