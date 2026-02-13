import { motion } from 'framer-motion';
import '../styles/Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background">
                {/* Placeholder Image - high quality Korean food table */}
                <img
                    src="https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80"
                    alt="Traditional Korean Table"
                />
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-content container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="hero-text"
                >
                    <h2 className="hero-subtitle">전통과 현대의 조화</h2>
                    <h1 className="hero-title">한식의 깊이</h1>
                    <p className="hero-description">
                        자연을 담은 건강한 맛, 한국의 정서를 경험하세요.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-primary"
                    >
                        메뉴 보기
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
