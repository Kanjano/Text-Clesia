import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';

@Component({
  selector: 'app-request-document',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './request-document.html',
  styleUrls: ['./request-document.css']
})
export class RequestDocumentComponent {
  // Hardcoded for now, should come from User session
  request = {
    userId: 1, // Placeholder
    dioceseId: 1, // Placeholder
    documentType: 'BAPTISM'
  };
  message = '';

  constructor(private http: HttpClient, private router: Router) { }

  onSubmit() {
    this.http.post(environment.apiUrl + '/requests', this.request).subscribe({
      next: (res: any) => {
        this.message = 'Request created successfully! ID: ' + res.id;
        setTimeout(() => this.router.navigate(['/dashboard']), 2000);
      },
      error: (err) => {
        this.message = 'Error creating request.';
        console.error(err);
      }
    });
  }
}
