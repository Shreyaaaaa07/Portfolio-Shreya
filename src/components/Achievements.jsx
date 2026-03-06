import { Trophy, Award, Medal } from 'lucide-react';
import SectionContainer from './SectionContainer';
import './Achievements.css';

const achievements = [
    {
        title: "Represented LNCT Group",
        description: "At LinkedIn Learning Campus Connect, Gurugram",
        icon: <Trophy size={24} className="text-gradient" />
    },
    {
        title: "Participated in Hackathons",
        description: "Jagran Lake University Hackathon (Bhopal) & Smart India Hackathon (2024 & 2025)",
        icon: <Medal size={24} className="text-gradient" />
    },
    {
        title: "Certifications",
        description: "Python for Data Science & Machine Learning (LinkedIn Learning), GenAI (LinkedIn Learning), AIML (Samatrix Consulting)",
        icon: <Award size={24} className="text-gradient" />
    }
];

export default function Achievements() {
    return (
        <SectionContainer
            id="achievements"
            title="Achievements & Certifications"
            subtitle="Milestones, hackathons, and continuous learning."
        >
            <div className="achievements-grid">
                {achievements.map((item, index) => (
                    <div key={index} className="achievement-card glass">
                        <div className="achievement-icon">
                            {item.icon}
                        </div>
                        <div className="achievement-content">
                            <h4 className="achievement-title">{item.title}</h4>
                            <p className="achievement-desc">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </SectionContainer>
    );
}
