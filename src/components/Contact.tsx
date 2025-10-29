import { Mail, Linkedin, Github, Phone } from "lucide-react";

const socialLinks = [
  {
    name: "Email",
    icon: Mail,
    href: "mailto:paddureddy2004@gmaill.com",
    label: "paddureddy2004@gmaill.com",
  },
  {
    name: "Phone",
    icon: Phone,
    href: "tel:+918125453898",
    label: "+91 8125453898",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://linkedin.com/in/padmini-devarinti",
    label: "Connect on LinkedIn",
  },
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/padmini-devarinti",
    label: "View GitHub Profile",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
          Let's Connect
        </h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm always open to discussing new projects, opportunities, and collaborations. 
          Whether you have a question or just want to say hello, feel free to reach out!
        </p>
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.href}
                className="flex items-center gap-4 p-6 bg-card border border-border rounded-lg hover:border-accent transition-all duration-300 hover:shadow-lg group"
              >
                <Icon size={24} className="text-accent group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <p className="font-bold text-foreground group-hover:text-accent transition-colors">
                    {link.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{link.label}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
