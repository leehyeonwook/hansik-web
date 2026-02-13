import { motion } from 'framer-motion';
import DishCard from './DishCard';
import { dishes } from '../data/dishes';
import '../styles/DishGrid.css';

const DishGrid = ({ onDishClick }) => {
    return (
        <section className="dish-grid-section container" id="menu">
            <div className="section-header">
                <span className="section-label">정성스런 메뉴</span>
                <h2 className="section-title">인기 메뉴</h2>
            </div>

            <motion.div
                className="dish-grid"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ staggerChildren: 0.1 }}
            >
                {dishes.map((dish) => (
                    <motion.div
                        key={dish.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <DishCard dish={dish} onClick={onDishClick} />
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default DishGrid;
