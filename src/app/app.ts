
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  // Personal information
  name = 'Yash Godbole';

  role = '.NET Backend Developer';

  description =
    'I build scalable backend applications and REST APIs using C#, ASP.NET Core, SQL Server and Azure.';

  // Technologies to display in the hero section
  technologies = [
    'C#',
    'ASP.NET Core',
    'Web API',
    'Entity Framework Core',
    'SQL Server',
    'Azure'
  ];

  // GitHub repository
  githubUrl =
    'https://github.com/yashgodbole17/yash-godbole-portfolio';
}
