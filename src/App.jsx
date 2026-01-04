import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';

const App = () => {
    return (
        <div className='w-full min-h-screen bg-gray-900 text-amber-50 '>
            <Navbar />
            <Home />
            <Footer />
        </div>
    );
}

export default App;
