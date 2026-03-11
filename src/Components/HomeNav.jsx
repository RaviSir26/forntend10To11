import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useDispatch } from 'react-redux';
import { NavLink, Outlet, useNavigate } from 'react-router';
import { searchUserData } from '../Redux/Slices/CurdSlice';


function HomeNav() {
    const [searchData, setSearchData] = useState("");

    const dispatch  = useDispatch();
    const navigate = useNavigate();

    useEffect(()=>{
        dispatch(searchUserData(searchData))
    },[searchData])

    return (
        <>
            <Navbar expand="lg" className="bg-body-tertiary">
                <Container fluid>
                    <Navbar.Toggle aria-controls="navbarScroll" />
                    <Navbar.Collapse id="navbarScroll">
                        <Nav
                            className="me-auto my-2 my-lg-0"
                            style={{ maxHeight: '100px' }}
                            navbarScroll
                        >
                          <NavLink to='/' style={{textDecoration: "none"}}>
                              <Navbar.Brand>Home</Navbar.Brand>
                          </NavLink>
                    
                            <NavLink to='/register' style={{textDecoration: "none"}}>
                             <Navbar.Brand>Register</Navbar.Brand>
                           </NavLink>

                            <NavLink to='/login' style={{textDecoration: "none"}}>
                             <Navbar.Brand>Login</Navbar.Brand>
                           </NavLink>

                            

                        </Nav>
                        <Form className="d-flex w-50">
                            <Form.Control
                                type="search"
                                placeholder="Search"
                                className="me-2"
                                aria-label="Search"
                                onChange={(e)=> setSearchData(e.target.value)}
                            />
                            <Button variant="outline-success" onClick={()=> {
                                localStorage.removeItem('token');
                                
                                navigate('/login')
                            }}>Logout</Button>
                        </Form>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <Outlet />
        </>
    );
}

export default HomeNav;