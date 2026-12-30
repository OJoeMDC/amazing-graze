import './App.css';
import Navbar from '../components/navbar/navbar';
import Herocard from '../components/hero-card/hero_card';
import Inventory from '../components/inventory/inventory';
import Infosection from '../components/infosection/infosection';

function App() {

  return (
    <div className='app-body'>
      <Navbar />
      <Herocard />
      <Inventory />
      <Infosection />
    </div>
  )
}

export default App
