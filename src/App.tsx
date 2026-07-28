
import './App.css'
import CommitBox from './components/Ui-Boxes/CommitBox/CommitBox'
import Footer from './components/Ui-Boxes/Footer/Footer'
import GitCartInfo from './components/Ui-Boxes/GitCartInfo/GitCartInfo'
import Header from './components/Ui-Boxes/Header/Header'
import HeroSetion from './components/Ui-Boxes/HeroSection/HeroSetion'
import InputBox from './components/Ui-Boxes/Input/InputBox'
import LanguageBox from './components/Ui-Boxes/LanguageBox/LanguageBox'
import MotionDemo from './components/Ui-Boxes/MotionDemo'
function App() {

  return (
    <>
      <div className='px-5'>
        <Header />
        <InputBox />
        <HeroSetion/>
        <GitCartInfo />
        <div className=' md:gap-5 grid grid-row-2 lg:grid-cols-2'>
          <LanguageBox />
          <CommitBox />
        </div>
      </div>
      <Footer />
      <MotionDemo/>
    </>
  )
}

export default App
