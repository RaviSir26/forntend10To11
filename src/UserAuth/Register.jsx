import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { register } from '../Redux/Slices/UserAuthSlice';
import { NavLink, useNavigate } from 'react-router';

function Register(props) {

    const [registerUser, setRegisterUser] = useState({});
    const navigate = useNavigate();

    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(register(registerUser));
        alert('You Register Successfully...');
        navigate('/login');
    }
    return (
        <div className="container my-5 register-box">
            <h1 className="text-center"> Register</h1>
            <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-md-12">
                    <label for="inputEmail1" className="form-label">User Name</label>
                    <input type="text" name="username" className="form-control" id="inputEmail1" onChange={(e) => setRegisterUser({ ...registerUser, username: e.target.value })} />
                </div>
                <div className="col-md-12">
                    <label for="inputEmail2" className="form-label">Email</label>
                    <input type="text" name="useremail" className="form-control" id="inputEmail2" onChange={(e) => setRegisterUser({ ...registerUser, useremail: e.target.value })} />
                </div>
                <div className="col-md-12">
                    <label for="inputPassword4" className="form-label">Password</label>
                    <input type="password" name="userpassword" className="form-control" id="inputPassword4" onChange={(e) => setRegisterUser({ ...registerUser, userpassword: e.target.value })} />
                </div>
                <div className="col-12 text-center">
                    <button type="submit" className="btn btn-dark mx-3" style={{ fontSize: "1.4rem" }}>Register</button>
                    
                    <NavLink to="/login">
                       <button className="btn btn-warning" style={{ fontSize: "1.4rem" }}>Login</button>
                    </NavLink>
                    
                </div>
            </form>
        </div>
    );
}

export default Register;