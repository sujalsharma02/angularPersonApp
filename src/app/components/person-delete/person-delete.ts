import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { PersonService, Person } from '../../services/person';

@Component({
  selector: 'app-person-delete',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './person-delete.html',
  styleUrl: './person-delete.css'
})
export class PersonDeleteComponent implements OnInit {
  person: Person | null = null;
  loading = true;
  error = '';
  personId: string | null = null;

  constructor(
    private personService: PersonService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.personId = this.route.snapshot.paramMap.get('id');
    if (this.personId) {
      this.loadPerson(this.personId);
    } else {
      this.error = 'Invalid Person ID';
      this.loading = false;
    }
  }

  loadPerson(id: string): void {
    this.personService.getPerson(id).subscribe({
      next: (data) => {
        this.person = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load person details.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  confirmDelete(): void {
    if (this.personId) {
      this.loading = true;
      this.personService.deletePerson(this.personId).subscribe({
        next: () => this.router.navigate(['/people']),
        error: (err) => {
          this.error = 'Failed to delete person.';
          this.loading = false;
          console.error(err);
        }
      });
    }
  }
}
