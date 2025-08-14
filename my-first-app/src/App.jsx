import React from 'react';
import Header from './components/Header';
import Profile from './components/Profile';
import Footer from './components/Footer';

function App(){
    return(
    <div className='main-container'>
        <Header/>
        <Profile/>
        <Footer/>
    </div>
    );
}

export default App;