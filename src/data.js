export const profile = {
  name: "Talha Khaja Hussain",
  role: "Full-Stack Developer",
  location: "Hyderabad, Telangana, India",
  email: "your.email@example.com",
  github: "https://github.com/Talha11998",
  linkedin: "https://www.linkedin.com/",
  resume: "/resume.pdf",
  intro:
    "I build practical, user-focused web applications with clean interfaces, reliable APIs and database-backed features. I enjoy taking a product from an idea to a working deployment.",
};

export const skills = [
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS","Next.js","Redux"] },
  { group: "Backend", items: ["Node.js", "Express.js","JWT Authentication","NestJS","RESTful APIs","Socket.IO","bcrypt"]},
  { group: "Databases", items: ["MongoDB", "MySQL", "Sequelize", "Mongoose","PostgreSQL"] },
  { group:"Cloud & DevOps", items:["AWS (EC2, RDS, S3)", "Version Control","Git", "GitHub","CI/CD","Docker","Jenkins","Nginx","PM2","Postman","Vercel"]},
  { group:"Languages",items:["TypeScript","JavaScript","Java"]}
];

export const projects = [
  {
    name: "ITSM Application",
    category: "Full-Stack · IT Service Management",
    description:
      "A service-management application focused on ticket workflows, role-based access, incident handling, SLA tracking and notifications.",
    features: ["Admin, agent and user roles", "Ticket and incident workflows", "SLA tracking and notifications"],
    stack: ["React", "Node.js", "Express", "MongoDB", "Mongoose", "Socket.IO"],
    github: "https://github.com/Talha11998/ITSM_APP",
    live: "https://itsm-app-two.vercel.app/login",
    accent: "from-indigo-500 to-violet-500",
    mark: "IT",
  },
  {
    name: "Expense Tracker",
    category: "Full-Stack · Finance",
    description:
      "An expense tracking application with authenticated user flows, paginated expense records, premium checkout integration and leaderboard features.",
    features: ["Login and signup with JWT", "Expense CRUD and pagination", "Premium checkout and leaderboard"],
    stack: ["React", "Node.js", "Express", "Sequelize", "MySQL", "Cashfree"],
    github: "https://github.com/Talha11998/Expense_tracker-main",
    live: "https://expense-tracker-main-tau.vercel.app/login",
    user_id:"user000@gmail.com",
    password:"12345678",
    accent: "from-emerald-500 to-teal-500",
    mark: "₹",
  },
  {
    name: "Toll Management System",
    category: "Full-Stack · Operations",
    description:
      "A toll-plaza management system covering vehicle journeys, passes, payments, tariff rules and administrative reporting.",
    features: ["Vehicle and pass management", "Cashfree renewal payment flow", "Plaza and revenue dashboards"],
    stack: ["React", "Node.js", "Express", "Sequelize", "MySQL", "Cashfree"],
    github: "https://github.com/Talha11998/TollManagement_App",
    live: "https://toll-management-app-lake.vercel.app/user",
    accent: "from-orange-500 to-rose-500",
    mark: "TM",
  },
];

export const internship_experience = [
  {
    role: "Mern Stack Developer",
    company: "Technokrate Pvt. Ltd.",
    period: "Previous experience",
    detail: "6-Months Professional Experience as Mern Stack Developer",
  },
];
