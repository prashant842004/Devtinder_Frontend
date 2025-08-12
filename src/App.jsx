import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Profile from './Main-pages/Profile'
import Login from './Main-pages/Login'
import Home from './Main-pages/Home'
import { Provider } from 'react-redux'
import appStore from './Utils/appStore'
import Feed from './Main-pages/Feed'
import Setting  from './Components/Setting';
import FirstPage from './Main-pages/FIrstPage'
import Connections  from './Components/Connections'
import Requests from './Components/Requests'




function App() {

  return (
    <>
      <Provider store={ appStore }>
      <BrowserRouter basename='/' >
          <Routes >
                <Route path="/" element={<Home/>}>
                <Route path="/login" element={<Login/>}/>
                <Route path="/feed" element={<Feed/>}/>
                <Route path="/Firstpage" element={<FirstPage/>}/>
                <Route path="/Setting" element={<Setting/>}/>
                <Route path="/profile" element={<Profile/>}/>
                <Route path="/Connections" element={<Connections/>}/>
                <Route path="/Requests" element={<Requests/>}/>
                </Route>
          </Routes>
      </BrowserRouter>
      </Provider>
    </>
  )
}

export default App;
