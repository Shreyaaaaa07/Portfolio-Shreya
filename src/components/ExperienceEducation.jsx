import { Briefcase, GraduationCap, Calendar } from 'lucide-react';
import SectionContainer from './SectionContainer';
import './ExperienceEducation.css';

const education = [
    {
        degree: "B. Tech – CSE (AI & ML)",
        institution: "LNCT University, Bhopal (Autonomous)",
        year: "2023 - 2027",
        score: "CGPA: 9.09 (Pursuing)"
    },
    {
        degree: "Class XII",
        institution: "SNBP International School",
        year: "2023",
        score: "73%"
    },
    {
        degree: "Class X",
        institution: "Pratibha International School",
        year: "2021",
        score: "80%"
    }
];

export default function ExperienceEducation() {
    return (
        <SectionContainer
            id="experience"
            title="Experience & Education"
            subtitle="My academic journey and professional experiences."
        >
            <div className="timeline-container">

                {/* Education Section */}
                <div className="timeline-column">
                    <div className="timeline-header">
                        <GraduationCap className="text-gradient" size={28} />
                        <h3>Education</h3>
                    </div>

                    <div className="timeline">
                        {education.map((item, index) => (
                            <div key={index} className="timeline-item glass">
                                <div className="timeline-dot"></div>
                                <h4 className="timeline-title">{item.degree}</h4>
                                <div className="timeline-subtitle text-gradient">{item.institution}</div>
                                <div className="timeline-meta">
                                    <span className="timeline-date">
                                        <Calendar size={14} /> {item.year}
                                    </span>
                                    <span className="timeline-score">{item.score}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </SectionContainer>
    );
}
