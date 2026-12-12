import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingScreen from './pages/LandingScreen'
import Feedback from './pages/Feedback'
import AdminListing from './pages/AdminListing'
import AppLayout from './layout/AppLayout'
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<LandingScreen />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path='/admin-feedbacks' element={<AdminListing/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App