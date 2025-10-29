import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Campus Bridge – Integrated Academic LMS + Coding Platform",
    description: "Full-stack web application unifying academic course management and technical skill development. Features LMS functionalities, AI-powered tools (GPT/Gemini APIs), live group code rooms, and role-based dashboards for students, faculty, and placement officers.",
    technologies: ["Full Stack", "AI Integration", "GPT/Gemini API", "Real-time Collaboration", "Role-based Access"],
    date: "April 2025",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Hackathon Management & Registration Platform",
    description: "Comprehensive platform designed to streamline hackathon organization with role-based access for Participants, Organizers, and Judges. Features include team formation, submission workflows, live announcements, real-time chat, and judging panel management.",
    technologies: ["Full Stack", "Real-time Features", "User Authentication", "Role-based System"],
    date: "November 2024",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Responsive E-Commerce Website",
    description: "Feature-rich e-commerce platform replicating Amazon's UI with product listings, navigation, and shopping cart functionality. Built with modular, reusable components and mobile-first responsive design principles.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    date: "January 2025",
    liveUrl: "#",
    githubUrl: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-1 gap-8 max-w-4xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-lg p-8 hover:border-accent transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <span className="text-sm text-muted-foreground whitespace-nowrap ml-4">
                  {project.date}
                </span>
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-medium px-3 py-1 bg-muted rounded-full text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={project.liveUrl}
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-glow transition-colors"
                >
                  <ExternalLink size={16} />
                  <span>View Project</span>
                </a>
                <a
                  href={project.githubUrl}
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors"
                >
                  <Github size={16} />
                  <span>Source Code</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
