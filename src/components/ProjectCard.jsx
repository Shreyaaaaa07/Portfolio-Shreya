import { ExternalLink, Github } from 'lucide-react';
import './ProjectCard.css';

export default function ProjectCard({ title, description, tags, githubLink, demoLink }) {
    return (
        <div className="project-card glass">
            <div className="project-content">
                <h3 className="project-title">{title}</h3>
                <p className="project-description">{description}</p>

                <div className="project-tags">
                    {tags.map((tag, index) => (
                        <span key={index} className="project-tag">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="project-links">
                    {githubLink && (
                        <a href={githubLink} target="_blank" rel="noopener noreferrer" className="project-link">
                            <Github size={20} />
                            <span>Source</span>
                        </a>
                    )}
                    {demoLink && (
                        <a href={demoLink} target="_blank" rel="noopener noreferrer" className="project-link">
                            <ExternalLink size={20} />
                            <span>Live Demo</span>
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}
