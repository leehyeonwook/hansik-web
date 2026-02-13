import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import DishGrid from './components/DishGrid';
import DishModal from './components/DishModal';

function App() {
  const [selectedDish, setSelectedDish] = useState(null);

  const handleDishClick = (dish) => {
    setSelectedDish(dish);
  };

  const handleCloseModal = () => {
    setSelectedDish(null);
  };

  return (
    <div className="app">
      <Navigation />
      <Hero />
      <Introduction />
      <DishGrid onDishClick={handleDishClick} />
      <DishModal dish={selectedDish} onClose={handleCloseModal} />

      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        backgroundColor: 'var(--color-primary-black)',
        color: 'var(--color-text-muted)',
        marginTop: 'auto'
      }}>
        <p>&copy; 2024 HANSIK. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
