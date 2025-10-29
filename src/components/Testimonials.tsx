const achievements = [
  {
    title: "LeetCode Problem Solver",
    description: "Solved 100+ coding problems on LeetCode, demonstrating strong problem-solving skills and algorithmic thinking.",
    icon: "🏆",
  },
  {
    title: "Build with India Hackathon",
    description: "Participated in the Build with India hackathon, collaborating with developers to create innovative solutions.",
    icon: "💻",
  },
  {
    title: "InnovetX Hackathon",
    description: "Competed in the InnovetX hackathon, showcasing technical skills and teamwork in a competitive environment.",
    icon: "🚀",
  },
];

const certifications = [
  "Python Essential – Cisco Networking",
  "Introduction to Cyber Security – Cisco Networking",
  "Java – Talentio A2I",
  "Generative AI Professional – Oracle",
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">
          Achievements & Certifications
        </h2>
        
        {/* Achievements */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-accent mb-8">Key Achievements</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-8 hover:border-accent transition-colors"
              >
                <div className="text-4xl mb-4">{achievement.icon}</div>
                <h4 className="font-bold text-foreground mb-3">{achievement.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold text-accent mb-8">Professional Certifications</h3>
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-card border border-border rounded-lg p-4 hover:border-accent transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                <span className="text-muted-foreground font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
