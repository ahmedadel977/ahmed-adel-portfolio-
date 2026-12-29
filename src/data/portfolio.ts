export const profile = {
  name: 'Ahmed Adel Alqenawy',
  title: 'Software Engineer · Backend .NET Developer',
  location: 'Egypt',
  email: 'ahmedadelalqenawy06@gmail.com',
  phone: '+201066768420',
  github: 'https://github.com/ahmedadel977',
  linkedin: 'https://www.linkedin.com/in/ahmed-alqenawy-028129382',
  cv: '/documents/Ahmed_Adel_Alqenawy_NET_Backend_CV3.pdf',
  summary: 'Computer Science student specializing in backend development with C# and ASP.NET Core. I build REST APIs and backend systems with Clean Architecture, CQRS, Entity Framework Core, and SQL Server, with hands-on work in security, caching, background processing, real-time communication, testing, and containerized deployment.',
}

export const projects = [
  {
    id: 'mechanicshop', number: '01', name: 'MechanicShop', kind: 'Workshop Management Backend API', featured: true,
    description: 'A multi-branch workshop management API for work orders, customers, vehicles, scheduling, and invoicing.',
    details: 'Designed around Clean Architecture and CQRS with MediatR, FluentValidation, and the Result pattern. Branch-level data isolation uses memberships and EF Core global query filters. Includes Identity with JWT and refresh tokens, role and policy authorization, Redis-backed HybridCache, output caching, rate limiting, booking cleanup, SignalR work-order notifications, and PDF invoices with QuestPDF.',
    stack: ['.NET 10', 'ASP.NET Core', 'Clean Architecture', 'CQRS', 'MediatR', 'EF Core', 'SQL Server', 'Redis', 'SignalR', 'Docker'],
    impact: '450+ automated tests', proof: 'xUnit, Testcontainers, Docker Compose observability, and GitHub Actions CI/CD.',
    github: 'https://github.com/ahmedadel977/MechanicShop-V2', demo: 'https://mechanic-shop-frontend.vercel.app/#/login', accent: 'blue',
  },
  {
    id: 'jogo', number: '02', name: 'Jogo', kind: 'AI-Powered Football Talent Discovery · Hackathon', featured: false,
    description: 'A platform where players upload match videos and scouts discover talent through AI-generated performance reports.',
    details: 'Built the complete backend with modules for authentication, players, video uploads, analysis reports, scout discovery, and contact requests. Integrated a separate Python computer-vision service over HTTP and orchestrated asynchronous analysis with Hangfire. JWT refresh tokens are stored in Redis, with ASP.NET Identity and API rate limiting.',
    stack: ['.NET 10', 'ASP.NET Core Web API', 'Clean Architecture', 'MediatR', 'EF Core', 'Hangfire', 'Redis', 'JWT', 'Docker'],
    impact: 'Complete backend implementation', proof: 'Collaborated with AI, frontend, and business teams; used FluentValidation and an external computer-vision service.',
    github: 'https://github.com/ahmedadel977/jogo', demo: 'https://jogo-frontend-ghcq.vercel.app/welcome', accent: 'violet',
  },
]

export const skillGroups = [
  { name: 'Backend', items: ['C#', '.NET 8 / 9 / 10', 'ASP.NET Core Web API', 'ASP.NET Core MVC', 'RESTful APIs', 'Entity Framework Core', 'LINQ', 'Dependency Injection', 'Middleware'] },
  { name: 'Architecture', items: ['Clean Architecture', 'Domain-Driven Design', 'CQRS', 'MediatR', 'Repository Pattern', 'SOLID', 'OOP', 'Design Patterns', 'UML', 'System Design'] },
  { name: 'Data & Security', items: ['SQL Server', 'T-SQL', 'SQL Server Internals', 'Database Design / ERD', 'Indexing', 'Query Optimization', 'Redis / Upstash', 'ASP.NET Core Identity', 'JWT', 'Refresh Tokens', 'RBAC', 'Policy Authorization'] },
  { name: 'Testing & Observability', items: ['xUnit', 'Moq', 'Unit & Integration Testing', 'Testcontainers', 'FluentValidation', 'Serilog', 'OpenTelemetry', 'Prometheus', 'Grafana', 'Seq'] },
  { name: 'Real-time & Background', items: ['SignalR', 'WebSockets', 'Hangfire', 'Background Services', 'Async / Await', 'Caching Strategies'] },
  { name: 'DevOps & Fundamentals', items: ['Docker', 'Docker Compose', 'Git', 'GitHub Actions', 'CI/CD', 'IIS Deployment', 'Postman', 'Swagger / Scalar', 'Data Structures', 'Algorithms', 'Operating Systems', 'Computer Networks', 'Concurrency', 'HTML', 'CSS', 'JavaScript', 'HTTP / HTTPS', 'SDLC'] },
]

export const certificates = [
  { title: 'Mastering ASP.NET Core Concepts to Production-Ready APIs', issuer: 'Course completion certificate', image: '/assets/certificates/aspnet-core-course.pdf', type: 'pdf' },
  { title: 'Top Member · Backend Track', issuer: 'Technical Gates Workshop', image: '/assets/certificates/backend-excellence.jpg', type: 'image' },
  { title: 'Top Member · Backend Circle', issuer: 'Awarded for February', image: '/assets/certificates/backend-top-member.png', type: 'image' },
  { title: 'Workshop Organizer', issuer: 'Technical Gates Workshop · CIS Team', image: '/assets/certificates/workshop-organizer.jpg', type: 'image' },
]

export const activities = [
  { role: 'Backend Developer', org: 'RedDev Hackathon · Mega Team', date: '2026', body: 'Built the complete backend for Jogo, an AI-powered football talent discovery platform, collaborating with AI, frontend, and business teams.' },
  { role: 'Tech Squad Manager', org: 'CIS Team · Mansoura University', date: '', body: 'Coordinated technical squad activities, organized task distribution, monitored progress, and supported technical initiatives.' },
  { role: '.NET Supervisor', org: 'CIS Team · Mansoura University', date: '', body: 'Guided members through C#, OOP, and ASP.NET Core learning paths; followed up on technical tasks and supported practical learning.' },
]
