import '@fontsource/inter';
import { Route, Routes } from 'react-router'
import './App.css'
import { Topic } from './pages/Topic'
import { Home } from './pages/Home'
import { MyNavBar } from './components/myNavBar'
import { Card } from './pages/Card'
import { AddCard } from './components/AddCard'
import { AddTopic } from './components/AddTopic';
function App() {

  return (
    <div>
      <MyNavBar/>
      <br />
      <br />
      <br />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/topics" element={<Topic />} />
      <Route path="/topics/:id" element={<Card />} />
      <Route path="/addnew/:id" element={<AddCard />} />
      <Route path="/addtopic" element={<AddTopic />} />
      </Routes>
    </div>
  )
}

export default App
