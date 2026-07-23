
import './App.css'
import GitCartInfo from './components/Ui-Boxes/GitCartInfo/GitCartInfo'
import Header from './components/Ui-Boxes/Header/Header'
import InputBox from './components/Ui-Boxes/Input/InputBox'
function App() {

  return (
    <>
     <div className='px-5'>
      <Header/>
      <InputBox/>
      <GitCartInfo/>
     </div>     
    </>
  )
}

export default App
