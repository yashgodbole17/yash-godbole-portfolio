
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
    'Azure',
    'Angular',
    'TypeScript',
    'HTML',
    'SCSS'
  ];

  // GitHub repository
  githubUrl =
    'https://github.com/yashgodbole17/yash-godbole-portfolio';

  // About section information
  aboutDescription =
    'I am a .NET Backend Developer with hands-on experience in building REST APIs and backend applications. I also develop frontend applications using Angular and TypeScript. I enjoy building end-to-end solutions while continuously improving my skills across backend and frontend technologies.';

  aboutFocus = [
    'Backend Development',
    'REST API Development',
    'Frontend Development',
    'Angular Development',
    'Database Design',
    'Cloud Integration'
  ];

  // Technical skills grouped by category
  skills = [
    {
      category: 'BACKEND DEVELOPMENT',
      technologies: [
        'C#',
        'ASP.NET Core',
        'Web API',
        'Entity Framework Core',
        'LINQ'
      ]
    },
    {
      category: 'FRONTEND DEVELOPMENT',
      technologies: [
        'Angular',
        'TypeScript',
        'HTML',
        'SCSS'
      ]
    },
    {
      category: 'DATABASE',
      technologies: [
        'SQL Server',
        'Azure SQL'
      ]
    },
    {
      category: 'CLOUD & TOOLS',
      technologies: [
        'Microsoft Azure',
        'Service Bus',
        'Event Grid',
        'Git',
        'GitHub',
        'Postman',
        'Swagger'
      ]
    }
  ];

  experiences = [
    {
      company: 'SFON Technologies LLP',
      role: 'Dot Net Developer',
      duration: 'May 2026 – Present',
      location: 'Hyderabad, India',
      description: [
        'Developing backend applications using C# and ASP.NET Core.',
        'Building REST APIs and working with Entity Framework Core and SQL Server.',
        'Working with Azure, Docker and CI/CD workflows.'
      ],
      technologies: [
        'C#',
        'ASP.NET Core',
        'Web API',
        'Entity Framework Core',
        'SQL Server',
        'Azure',
        'Docker'
      ]
    },
    {
      company: 'Entujn Tech Pvt. Ltd.',
      role: 'Dot Net Developer',
      duration: 'Apr 2025 – Jan 2026',
      location: 'Nagpur, India',
      description: [
        'Developed and integrated REST APIs for the IoTFier MedGPS Admin Portal.',
        'Worked with Azure AD authentication and role-based access control.',
        'Integrated Azure Service Bus and Event Grid for license-key activation workflows.'
      ],
      technologies: [
        'C#',
        'ASP.NET Core',
        'REST API',
        'Azure AD',
        'Service Bus',
        'Event Grid',
        'SQL Server'
      ]
    }
  ];
}
