import { motion } from 'framer-motion';
import '../styles/DishCard.css';

const DishCard = ({ dish, onClick }) => {
    return (
        <motion.div
            className="dish-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            onClick={() => onClick(dish)}
        >
            <div className="dish-image-wrapper">
                <img src={dish.image} alt={dish.name} loading="lazy" />
            </div>
            <div className="dish-info">
                <span className="dish-category">{dish.category}</span>
                <h3 className="dish-name">{dish.name}</h3>
                <span className="dish-en-name">{dish.enName}</span>
                <p className="dish-price">₩ {dish.price}</p>
            </div>
        </motion.div>
    );
};

export default DishCard;
