const skills = {
  "Programming Languages": ["Java (OOPS)", "Python", "JavaScript", "HTML", "CSS", "MySQL"],
  "Frameworks & Technologies": ["Full Stack Development", "GitHub", "AI Integration", "GPT/Gemini API"],
  "Developer Tools": ["VS Code", "Eclipse", "Google Colab"],
  "Coursework & Knowledge": ["Data Structures", "Algorithms", "Database Management", "Deep Learning", "Artificial Intelligence"],
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">
          Skills & Technologies
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="space-y-4">
              <h3 className="text-xl font-bold text-accent mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-muted-foreground"
                  >
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="font-medium">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
