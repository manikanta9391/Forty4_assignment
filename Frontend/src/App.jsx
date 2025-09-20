import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import Home from "./Pages/Home";
import UserById from './Pages/UserById';
import RegistrationForm from './Pages/RegistrationForm';
import UserDetails from './Pages/UserById';
import "./App.css";
const App = () => {
  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div className="body-container">
         <div className="sidebar">
            <Sidebar />
         </div>
         <div className="userDetails-container">
               <Routes>
                  <Route path='/' element={<Home />}/>
                  <Route path='/registartion' element={<RegistrationForm />}/>
                  <Route path='/user/:id' element={<UserById />}/>
               </Routes>
         </div>
      </div>
    </div>
  );
};
export default App;
