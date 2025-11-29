// src/commands/seeders/user.seeder.ts
import { randUserName, randEmail, randPassword } from '@ngneat/falso';
import { User } from '../../user/entities/user.entity';
import { v4 as uuidv4 } from 'uuid';

export class UserSeeder {
  static generateUsers(count: number = 10): User[] {
    const users: User[] = [];
    
    for (let i = 0; i < count; i++) {
      const user = new User(
        uuidv4(),
        randUserName(),
        randEmail(),
        randPassword(),
        [] // cvIds vide au début
      );
      users.push(user);
    }
    
    return users;
  }
}