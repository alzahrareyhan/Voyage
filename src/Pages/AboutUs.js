import './App.css';
import NavigationBar from './components/NavigationBar';
// import Intro from './components/Intro'

import AboutAsAtas from './components/AboutAsAtas';
import AboutAsTengah from './components/AboutAsTengah';
import AboutAsTengahBawah from './components/AboutAsTengahBawah';
import Ourteam from './components/Ourteam';
import Footer from './components/Footer'

import "./style/aboutUs.css"
import"./style/Ourteam.css"
// import "./style/landingPage.css"


//about us
function App() {
  return (
    <div>
    {/* intro atas */}
    <div className='myBG2'>
    <NavigationBar />
    <AboutAsAtas/>
    </div>
{/* intro end */}

     {/* about tengah*/}
     <div className='AboutAsTengah'>
      <AboutAsTengah/>
     </div>
    {/* about tengah*/}

     {/* about tengah bawah*/}
     <div className='AboutAsTengahBawah'>
      <AboutAsTengahBawah/>
     </div>
    {/* about tengah bawah*/}

     {/* about ourteam*/}
     <div className='Ourteam'>
      <Ourteam/>
     </div>
    {/* about tengah bawah*/}

    <div className='footer'>
    <Footer/>
    </div>

   </div>
  )
}


export default App;
