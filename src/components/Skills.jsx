import SectionContainer from './SectionContainer';
import './Skills.css';

const skillCategories = [
    {
        title: "Core Languages",
        skills: ["Python", "C++", "SQL (MySQL)", "JavaScript"]
    },
    {
        title: "Machine Learning & AI",
        skills: ["Scikit-Learn", "TensorFlow", "PyTorch", "NLP"]
    },
    {
        title: "Data Science",
        skills: ["NumPy", "Pandas", "Seaborn", "Matplotlib"]
    },
    {
        title: "Tools & Frameworks",
        skills: ["Flask", "Power BI", "Git", "GitHub", "React", "HTML/CSS"]
    }
];

export default function Skills() {
    return (
        <SectionContainer
            id="skills"
            title="Technical Skills"
            subtitle="The tools and technologies I use to build data-driven solutions and applications."
        >
            <div className="skills-grid">
                {skillCategories.map((category, index) => (
                    <div key={index} className="skill-category glass">
                        <h3 className="category-title text-gradient">{category.title}</h3>
                        <div className="skill-chips">
                            {category.skills.map((skill, skillIndex) => (
                                <span key={skillIndex} className="skill-chip">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </SectionContainer>
    );
}
