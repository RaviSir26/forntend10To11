import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useNavigate } from 'react-router';
import { loginUser } from '../Redux/Slices/UserAuthSlice';

function Login(props) {
    const [login, setLogin] = useState({});

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user, isLoading, error } = useSelector((state) => state.allAuth)
    // console.log(error);


    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await dispatch(loginUser(login));
        console.log(result);


        if (result.meta.requestStatus === "fulfilled") {
            navigate("/"); // Login success → redirect
        }
    }
    return (
        <div className="container my-5 login-box">
            <h1 className="text-center"> Login</h1>
            <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-md-12">
                    <label htmlFor="inputEmail1" className="form-label">User Email</label>
                    <input type="email" name="useremail" className="form-control" id="inputEmail1" onChange={(e) => setLogin({ ...login, useremail: e.target.value })} />
                </div>
                <div className="col-md-12">
                    <label htmlFor="inputPassword1" className="form-label">User Password</label>
                    <input type="password" name="userpassword" className="form-control" id="inputPassword1" onChange={(e) => setLogin({ ...login, userpassword: e.target.value })} />
                </div>
                <div className="col-12 text-center">
                    <button type="submit" className="btn btn-warning" style={{ fontSize: "1.4rem" }} disabled={isLoading}>Login</button>
                    <NavLink to="/register">
                        <button className="btn btn-dark mx-3" style={{ fontSize: "1.4rem" }}>Register</button>
                    </NavLink>

                </div>
            </form>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {user && <p>Welcome, {user.username}!</p>}
        </div>
    );
}

export default Login;