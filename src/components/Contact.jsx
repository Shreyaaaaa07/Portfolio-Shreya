import { Mail, Linkedin, Github } from 'lucide-react';
import SectionContainer from './SectionContainer';
import './Contact.css';

export default function Contact() {
    return (
        <SectionContainer
            id="contact"
            title="Get In Touch"
            subtitle="I'm currently seeking entry-level opportunities in Machine Learning. Let's connect!"
        >
            <div className="contact-container">
                <div className="contact-cards">

                    <a href="mailto:sharmashreya7676@gmail.com" className="contact-card glass">
                        <div className="contact-icon">
                            <Mail size={28} className="text-gradient" />
                        </div>
                        <h4 className="contact-title">Email</h4>
                        <p className="contact-detail">sharmashreya7676@gmail.com</p>
                    </a>

                    <a href="https://linkedin.com/in/shreya-sharma-111906285" target="_blank" rel="noopener noreferrer" className="contact-card glass">
                        <div className="contact-icon">
                            <Linkedin size={28} className="text-gradient" />
                        </div>
                        <h4 className="contact-title">LinkedIn</h4>
                        <p className="contact-detail">Connect Professionally</p>
                    </a>

                    <a href="https://github.com/Shreyaaaaa07" target="_blank" rel="noopener noreferrer" className="contact-card glass">
                        <div className="contact-icon">
                            <Github size={28} className="text-gradient" />
                        </div>
                        <h4 className="contact-title">GitHub</h4>
                        <p className="contact-detail">View My Repositories</p>
                    </a>

                </div>

                <div className="contact-cta">
                    <p className="contact-message">
                        Whether you have a question, an opportunity, or just want to say hi, I'll try my best to get back to you!
                    </p>
                    <a href="mailto:sharmashreya7676@gmail.com" className="btn-primary contact-btn">
                        Say Hello <Mail size={18} />
                    </a>
                </div>
            </div>
        </SectionContainer>
    );
}
