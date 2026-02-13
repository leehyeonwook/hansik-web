import { motion } from 'framer-motion';
import '../styles/Introduction.css';

const Introduction = () => {
    return (
        <section className="introduction container" id="philosophy">
            <div className="intro-content">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="intro-text-block"
                >
                    <span className="section-label">우리의 철학</span>
                    <h2 className="section-title">자연이 주는 선물</h2>
                    <p className="intro-description">
                        한식은 단순한 음식이 아닙니다. 계절의 흐름과 땅의 기운을 담아낸
                        오랜 지혜의 산물입니다. 발효의 미학을 통해 시간의 맛을 더하고,
                        오방색의 조화로 몸과 마음의 균형을 맞춥니다.
                    </p>
                </motion.div>
                <div className="intro-image-grid">
                    {/* Placeholder images */}
                    <div className="intro-img-wrapper img-1">
                        <img src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&q=80" alt="Kimchi fermentation" />
                    </div>
                    <div className="intro-img-wrapper img-2">
                        <img src="https://images.unsplash.com/photo-1594221708779-94832f4320d1?auto=format&fit=crop&q=80" alt="Korean Namul" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Introduction;
