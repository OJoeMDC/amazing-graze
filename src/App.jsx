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

       <a className="pill mockup-credit" href="https://osceolapages.com" target="_blank" rel="noopener">
                Mockup by <strong>OsceolaPages</strong> · (580) 557-0244
            </a>
    </div>
  )
}

export default App
