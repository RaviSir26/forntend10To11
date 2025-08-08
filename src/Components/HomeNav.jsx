import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useDispatch } from 'react-redux';
import { NavLink, Outlet } from 'react-router';
import { searchUserData } from '../Redux/Slices/CurdSlice';


function HomeNav() {
    const [searchData, setSearchData] = useState("");

    const dispatch  = useDispatch();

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
                           <NavLink to='/create' style={{textDecoration: "none"}}>
                             <Navbar.Brand>Create</Navbar.Brand>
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
                            <Button variant="outline-success">Search</Button>
                        </Form>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <Outlet />
        </>
    );
}

export default HomeNav;