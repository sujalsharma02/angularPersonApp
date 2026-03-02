import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { PersonService, Person } from '../../services/person';

@Component({
  selector: 'app-person-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './person-form.html',
  styleUrl: './person-form.css'
})
export class PersonFormComponent implements OnInit {
  person: Person = {
    Name: '',
    Age: null as unknown as number,
    Gender: '',
    'Mobile number': ''
  };
  isEditMode = false;
  personId: string | null = null;
  loading = false;
  error = '';

  constructor(
    private personService: PersonService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.personId = this.route.snapshot.paramMap.get('id');
    if (this.personId) {
      this.isEditMode = true;
      this.loadPerson(this.personId);
    }
  }

  loadPerson(id: string): void {
    this.loading = true;
    this.personService.getPerson(id).subscribe({
      next: (data) => {
        this.person = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load person data.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  onSubmit(): void {
    this.loading = true;
    if (this.isEditMode && this.personId) {
      this.personService.updatePerson(this.personId, this.person).subscribe({
        next: () => this.router.navigate(['/people']),
        error: (err) => {
          this.error = 'Failed to update person.';
          this.loading = false;
          console.error(err);
        }
      });
    } else {
      this.personService.createPerson(this.person).subscribe({
        next: () => this.router.navigate(['/people']),
        error: (err) => {
          this.error = 'Failed to create person.';
          this.loading = false;
          console.error(err);
        }
      });
    }
  }
}
