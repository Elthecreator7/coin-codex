import React from 'react'
import Navbar from './components/Navbar.JSX'
import AdSection from './components/AdSection.JSX'
import ExchangePage from './components/ExchangePage.JSX'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='max-w-screen'>
      <Navbar></Navbar>
      <AdSection></AdSection>
      <ExchangePage></ExchangePage>
      <Footer></Footer>
    </div>
  )
}

export default App