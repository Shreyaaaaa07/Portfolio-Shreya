import { motion } from 'framer-motion';

export default function SectionContainer({ id, title, subtitle, children }) {
    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut",
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id={id} className="section">
            <motion.div
                className="container"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <motion.h2
                        variants={itemVariants}
                        style={{ fontSize: '2.5rem', marginBottom: '1rem' }}
                    >
                        {title}
                    </motion.h2>
                    {subtitle && (
                        <motion.p
                            variants={itemVariants}
                            style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}
                        >
                            {subtitle}
                        </motion.p>
                    )}
                </div>

                <motion.div variants={itemVariants}>
                    {children}
                </motion.div>
            </motion.div>
        </section>
    );
}
