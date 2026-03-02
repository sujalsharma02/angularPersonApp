import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Person {
  _id?: string;
  Name: string;
  Age: number;
  Gender: string;
  'Mobile number': string;
}

@Injectable({
  providedIn: 'root'
})
export class PersonService {
  private storageKey = 'angular-person-data';

  constructor() { }

  private getStoredPeople(): Person[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  private savePeople(people: Person[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(people));
  }

  // Helper to generate a unique ID
  private generateId(): string {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  }

  getPeople(): Observable<Person[]> {
    // Return an observable of the localized data, with a tiny delay to simulate network
    return of(this.getStoredPeople()).pipe(delay(200));
  }

  getPerson(id: string): Observable<Person> {
    const people = this.getStoredPeople();
    const person = people.find(p => p._id === id);
    if (person) {
      return of(person).pipe(delay(100));
    }
    return throwError(() => new Error('Person not found'));
  }

  createPerson(person: Person): Observable<Person> {
    const people = this.getStoredPeople();
    const newPerson: Person = { ...person, _id: this.generateId() };
    people.push(newPerson);
    this.savePeople(people);
    return of(newPerson).pipe(delay(200));
  }

  updatePerson(id: string, person: Person): Observable<Person> {
    const people = this.getStoredPeople();
    const index = people.findIndex(p => p._id === id);
    if (index !== -1) {
      people[index] = { ...person, _id: id };
      this.savePeople(people);
      return of(people[index]).pipe(delay(200));
    }
    return throwError(() => new Error('Person not found'));
  }

  deletePerson(id: string): Observable<any> {
    let people = this.getStoredPeople();
    people = people.filter(p => p._id !== id);
    this.savePeople(people);
    return of({ success: true }).pipe(delay(200));
  }
}
