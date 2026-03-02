import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PersonService, Person } from '../../services/person';

@Component({
  selector: 'app-person-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './person-list.html',
  styleUrl: './person-list.css'
})
export class PersonListComponent implements OnInit {
  people: Person[] = [];
  loading = true;
  error = '';

  constructor(private personService: PersonService) { }

  ngOnInit(): void {
    this.loadPeople();
  }

  loadPeople(): void {
    this.personService.getPeople().subscribe({
      next: (data) => {
        this.people = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load directory. Is the Node.js backend running?';
        console.error(err);
        this.loading = false;
      }
    });
  }
}
