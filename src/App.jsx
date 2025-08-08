import { Route, Routes } from "react-router";
import HomeNav from "./Components/HomeNav";
import HomePage from "./Components/HomePage";
import CreatePage from "./Components/CreatePage";
import { Navigate } from "react-router";
import ReadPage from "./Components/ReadPage";
import UpdatePage from "./Components/UpdatePage";
import DeletePage from "./Components/DeletePage";

function App(props) {
    return (
        <div>
            <Routes>
               <Route path="/" element={<HomeNav/>}>
                    <Route index element={<HomePage/>}/>
                    <Route path="/create" element={<CreatePage/>}/>
                    <Route path="/read/:id" element={<ReadPage/>}/>
                    <Route path="/update/:id" element={<UpdatePage/>}/>
                     <Route path="/delete/:id" element={<DeletePage/>}/>
                    <Route path="*" element={<Navigate to='/'/>}/>
               </Route>
            </Routes>
        </div>
    );
}

export default App;

