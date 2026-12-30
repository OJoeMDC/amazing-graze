import './App.css';
import Navbar from '../components/navbar/navbar';
import Herocard from '../components/hero-card/hero_card';
import Inventory from '../components/inventory/inventory';
import Infosection from '../components/infosection/infosection';
import Footer from '../components/page_footer/page_footer';

function App() {

  return (
    <div className='app-body'>
      <Navbar />
      <Herocard />
      <Inventory />
      <Infosection />
      <Footer />
    </div>
  )
}

export default App
