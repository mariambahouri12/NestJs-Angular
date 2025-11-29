import { Injectable, signal } from '@angular/core';
import { CV } from '../models/cv.model';

@Injectable({
  providedIn: 'root'
})
export class CvService {
  // Signal pour la liste des CVs
  cvs = signal<CV[]>([
    {
      id: 1,
      name: 'Doe',
      firstname: 'John',
      age: 30,
      cin: 'AB123456',
      job: 'Développeur Full Stack',
      path: 'assets/images/john.jpg'
    },
    {
      id: 2,
      name: 'Smith',
      firstname: 'Jane',
      age: 25,
      cin: 'CD789012',
      job: 'Designer UI/UX',
      path: 'assets/images/jane.jpg'
    },
    {
      id: 3,
      name: 'Johnson',
      firstname: 'Mike',
      age: 35,
      cin: 'EF345678',
      job: 'DevOps Engineer',
      path: 'assets/images/mike.jpg'
    },
    {
      id: 4,
      name: 'Brown',
      firstname: 'Sarah',
      age: 28,
      cin: 'GH901234',
      job: 'Product Manager',
      path: 'assets/images/sarah.jpg'
    }
  ]);

  // Signal pour le CV sélectionné
  selectedCv = signal<CV | null>(null);

  // Méthodes
  selectCv(cv: CV): void {
    this.selectedCv.set(cv);
  }

  addCv(cv: Omit<CV, 'id'>): void {
    const newCv: CV = {
      ...cv,
      id: this.generateId()
    };
    this.cvs.update(cvs => [...cvs, newCv]);
  }

  private generateId(): number {
    return Math.max(...this.cvs().map(cv => cv.id)) + 1;
  }
}