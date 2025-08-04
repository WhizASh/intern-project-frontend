import { BrowserRouter, Route, Routes } from 'react-router-dom'
import {Signup} from './pages/Signup'
import {Signin} from './pages/Signin'
import { Dashboard } from './pages/Dashboard'
import {Send} from './pages/Send'
import { Landing } from './pages/Landing'


function App() {
  
  
  return (
    <>
      {/* CAN ADD A NAVBAR OR SOMETHING  THIS WILL RENDER THIS ELEMENT AS WELL AS A ELEMENT FOMR BELOW*/}
      
      <BrowserRouter>
        <Routes>
          <Route path='/admin/Signup' element={<Signup />}/>
          <Route path='/admin/Signin' element={<Signin />}/>
          <Route path='/admin/dashboard' element={<Dashboard />}/>
          <Route path='/application' element={<Send />}/>
          <Route path='/' element={<Landing />}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
