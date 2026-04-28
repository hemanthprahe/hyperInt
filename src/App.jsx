import React from 'react'


import "bootstrap/dist/css/bootstrap.min.css";
import Footer from './components/footer/Footer';
import { BrowserRouter } from 'react-router-dom';
import RctRoutes from './RctRoutes';
import Header from './components/Header/Header';

const App = () => {
  return (
    <div className="app-container">
      {/* <ReviewSection />
      <Footer/> */}
      <BrowserRouter>
        <Header/>
        <RctRoutes />
        <Footer />
      </BrowserRouter>

    </div>
  )
}

export default App