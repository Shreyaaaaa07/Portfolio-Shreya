import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import './Hero.css';

export default function Hero() {
    return (
        <section className="hero flex-center" id="hero">
            <div className="container">
                <div className="hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="hero-greeting text-gradient">Hello, I'm</span>
                        <h1 className="hero-title">Shreya Sharma</h1>
                        <h2 className="hero-subtitle">Machine Learning Enthusiast</h2>
                    </motion.div>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        I am a B.Tech student specializing in AI & ML, passionate about working with real datasets,
                        building and evaluating models, and contributing to practical AI-driven solutions.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <a href="#contact" className="btn-primary hero-btn">
                            Get in Touch <ArrowRight size={18} />
                        </a>
                        <a href="/Shreya_Sharma_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary hero-btn glass">
                            Download Resume <Download size={18} />
                        </a>
                    </motion.div>

                    {/* Abstract floating elements for a modern aesthetic */}
                    <div className="hero-blobs">
                        <div className="blob blob-1"></div>
                        <div className="blob blob-2"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
