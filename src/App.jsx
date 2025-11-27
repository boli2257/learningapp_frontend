import { Route, Routes } from 'react-router'
import './App.css'
import { Topic } from './pages/Topic'
import { AddCard } from './pages/AddCard'
import { Home } from './pages/Home'
import { myNavBar } from './components/myNavBar'
function App() {

  return (
    <div>
      <myNavBar/>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/topics" element={<Topic />} />
      <Route path="/addcard/:id" element={<AddCard />} />
      </Routes>
    </div>
  )
}

export default App
