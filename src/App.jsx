import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import Counter from './Pages/Counter'


function App() {


  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<Counter/>}/>
      </Routes>
    </>
  )
}

export default App