import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/DishModal.css';

const DishModal = ({ dish, onClose }) => {
    useEffect(() => {
        if (dish) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [dish]);

    if (!dish) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className="modal-content"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button className="modal-close" onClick={onClose}>&times;</button>
                    <div className="modal-image-wrapper">
                        <img src={dish.image} alt={dish.name} />
                    </div>
                    <div className="modal-info">
                        <span className="modal-category">{dish.category}</span>
                        <h2 className="modal-title">{dish.name}</h2>
                        <span className="modal-en-name">{dish.enName}</span>
                        <p className="modal-description">{dish.description}</p>
                        <hr className="modal-divider" />
                        <div className="modal-footer">
                            <span className="modal-price">₩ {dish.price}</span>
                            <button className="btn-order">주문하기</button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default DishModal;
