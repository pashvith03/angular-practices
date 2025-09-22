import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Services1 } from '../servicesA/services1';
import { PipesPipe } from '../pipes-pipe';
import { ImpurePipe } from '../impure-pipe';

@Component({
  selector: 'app-user',
  standalone: true, // Add this if using standalone components
  imports: [FormsModule, HttpClientModule, CommonModule,PipesPipe,ImpurePipe],
  templateUrl: './user.html',
  styleUrls: ['./user.css'] // ✅ Fixed typo: 'styleUrl' → 'styleUrls'
})
export class User implements OnInit {
  firstname: string = "";
  lastname: string = "";
  ageinp = "";
  phone = "";
  email: string = "";
  user1: any = [];
  isEdit: boolean = false;
  userId: any;
  date!: Date;

  constructor(
    private http: HttpClient,
    private cd: ChangeDetectorRef,
    public data: Services1
  ) {}

  ngOnInit() {
    this.getAllUsers();
    // If you want live time updating, uncomment below
    // setInterval(() => {
    //   this.date = new Date();
    // }, 1000);
  }

  getAllUsers() {
    this.data.getAllUsers().subscribe({
      next: (res) => {
        this.user1 = res;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching users:', err);
      }
    });
  }

  clicked() {
    const userData = {
      firstname: this.firstname,
      lastname: this.lastname,
      age: this.ageinp,
      phone: this.phone,
      email: this.email
    };

    if (!this.isEdit) {
      this.data.newuser(userData).subscribe({
        next: (res) => {
          this.getAllUsers();
          this.resetForm();
        },
        error: (err) => {
          console.error('Add user error:', err);
          alert('Please try again');
        }
      });
    } else {
      this.http.put(`http://localhost:4000/Users/${this.userId}`, userData).subscribe({
        next: (res) => {
          this.getAllUsers();
          this.resetForm();
          this.isEdit = false;
        },
        error: (err) => {
          console.error('Update error:', err);
        }
      });
    }
  }

  editbtn(user: any) {
    this.firstname = user.firstname;
    this.lastname = user.lastname;
    this.ageinp = user.age;
    this.phone = user.phone;
    this.email = user.email;
    this.isEdit = true;
    this.userId = user.id;
  }

  deletebtn(id: any) {
    this.http.delete(`http://localhost:4000/Users/${id}`).subscribe({
      next: (res) => {
        this.getAllUsers();
      },
      error: (err) => {
        console.error('Delete error:', err);
      }
    });
  }

  resetForm() {
    this.firstname = "";
    this.lastname = "";
    this.ageinp = "";
    this.phone = "";
    this.email = "";
    this.userId = null;
    this.isEdit = false;
  }
}
