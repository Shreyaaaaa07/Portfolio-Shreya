import SectionContainer from './SectionContainer';
import ProjectCard from './ProjectCard';
import './Projects.css';

const projects = [
    {
        title: "Customer Churn Prediction",
        description: "Developed a Customer Churn Prediction system. Performed data cleaning, EDA, and feature engineering to improve model performance. Implemented and compared Decision Tree, Random Forest, and XGBoost models. Evaluated using accuracy, precision, recall, and F1-score.",
        tags: ["Python", "Random Forest", "Scikit-Learn", "EDA", "XGBoost"],
        githubLink: "#",
    },
    {
        title: "Diabetes Prediction",
        description: "Trained supervised ML models (Random Forest, SVM) to predict early diabetes risk from structured health data. Implemented preprocessing, model evaluation (ROC, confusion matrix), and deployed a Flask-based prediction interface.",
        tags: ["Python", "Scikit-Learn", "Flask", "SVM"],
        githubLink: "#",
    },
    {
        title: "Brain Tumor Segmentation",
        description: "Developed a brain tumour segmentation system using the U-Net architecture to detect tumor regions from MRI images. Implemented the end-to-end deep learning pipeline using PyTorch, including preprocessing, model training, and evaluation with Dice Coefficient.",
        tags: ["Python", "PyTorch", "U-Net", "OpenCV"],
        githubLink: "#",
    }
];

export default function Projects() {
    return (
        <SectionContainer
            id="projects"
            title="Featured Projects"
            subtitle="A selection of my recent machine learning and data science work."
        >
            <div className="projects-grid">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={index}
                        title={project.title}
                        description={project.description}
                        tags={project.tags}
                        githubLink={project.githubLink}
                        demoLink={project.demoLink}
                    />
                ))}
            </div>
        </SectionContainer>
    );
}
