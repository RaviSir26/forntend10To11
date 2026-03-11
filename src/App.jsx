import './App.css';
import { Route, Routes } from "react-router";
import HomeNav from "./Components/HomeNav";
import HomePage from "./Components/HomePage";
import CreatePage from "./Components/CreatePage";
import { Navigate } from "react-router";
// import ReadPage from "./Components/ReadPage";
import ReadPage1 from "./Components/ReadPage1";
import UpdatePage from "./Components/UpdatePage";
import DeletePage from "./Components/DeletePage";

// Auth
import Register from './UserAuth/Register';
import Login from './UserAuth/Login';

function App(props) {
    return (
        <div>
            <Routes>
               <Route path="/" element={<HomeNav/>}>
                    <Route index element={<HomePage/>}/>
                    <Route path="/create" element={<CreatePage/>}/>
                    {/* <Route path="/read/:id" element={<ReadPage/>}/> */}
                    <Route path="/read/:id" element={<ReadPage1/>}/>
                    <Route path="/update/:id" element={<UpdatePage/>}/>
                     <Route path="/delete/:id" element={<DeletePage/>}/>
                    <Route path="*" element={<Navigate to='/'/>}/>
               </Route>
                <Route path='/register' element={<Register/>}/>
                <Route path='/login' element={<Login/>}/>
            </Routes>
        </div>
    );
}

export default App;

