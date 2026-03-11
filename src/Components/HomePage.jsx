import Button from 'react-bootstrap/Button';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { readData } from '../Redux/Slices/CurdSlice';
import Table from 'react-bootstrap/Table';
import Container from 'react-bootstrap/Container';
import { Navigate, NavLink, useNavigate } from 'react-router';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import MenuBookIcon from '@mui/icons-material/MenuBook';

function HomePage(props) {

    const [radioData, setRadioData] = useState(" ");

    let dispatch = useDispatch();
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const userData = useSelector((state) => state.allCurd.data);
    console.log(userData);


    const searchData = useSelector((state) => state.allCurd.searchData);

    useEffect(() => {
        if (userData.message === 'Invalid or Expired Token') {
            navigate('/login')
        }
        else if(token == null){
            navigate('/login')
        }
        dispatch(readData());
    }, [dispatch])

    return (
        <>
            {<div>
                <Container>
                    <h1 className='text-center'> Student Data</h1>

                    <div style={{ boxShadow: "2px -2px 8px 1px black", margin: "10px 37%", padding: "12px", fontSize: "1.1rem", fontWeight: "bold", borderRadius: "8px" }}>

                        <div className="form-check form-check-inline">
                            <input className="form-check-input" type="radio" name="gender" id="all"
                                checked={radioData === " "}
                                onChange={() => { setRadioData(" ") }}
                            />
                            <label className="form-check-label" htmlFor="all">All</label>
                        </div>
                        <div className="form-check form-check-inline">
                            <input className="form-check-input" type="radio" name="gender" id="male" value="Male"
                                checked={radioData === "Male"}
                                onChange={(e) => { setRadioData(e.target.value) }}
                            />
                            <label className="form-check-label" htmlFor='male'>Male</label>
                        </div>
                        <div className="form-check form-check-inline">
                            <input className="form-check-input" type="radio" name="gender" id="female" value="Female"
                                checked={radioData === "Female"}
                                onChange={(e) => { setRadioData(e.target.value) }}
                            />
                            <label className="form-check-label" htmlFor="female">Female</label>
                        </div>
                    </div>

                    <NavLink to="/create">
                        <Button variant="primary">User Register <AddIcon /> </Button> <br />
                    </NavLink> <br />
                    <Table striped bordered hover>
                        <thead>
                            <tr className='text-center'>
                                <th>User Id</th>
                                <th>User Image</th>
                                <th>User Name</th>
                                <th>User Age</th>
                                <th>User Email</th>
                                <th>User Gender</th>
                                <th>User Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                userData.filter((value) => {
                                    if (searchData.length === 0) {
                                        return value;
                                    }
                                    else {
                                        return value.student_name.toLowerCase().includes(searchData.toLowerCase());
                                    }
                                }).filter((value) => {
                                    if (radioData === "Male") {
                                        return value.student_gender === radioData;
                                    } else if (radioData === "Female") {
                                        return value.student_gender === radioData;
                                    } else {
                                        return value;
                                    }
                                }).map((value, index) => {
                                    console.log(value)
                                    return (
                                        <tr key={index} align="center" valign="middle">
                                            <td>{value._id}</td>
                                            <td><img src={`https://backend10to11.onrender.com/uploads/${value.student_photo}`} alt="Images" width={120} /></td>
                                            <td>{value.student_age}</td>
                                            <td>{value.student_name}</td>
                                            <td>{value.student_email}</td>

                                            <td>{value.student_gender}</td>
                                            <td>
                                                <NavLink to={`/update/${value._id}`}>
                                                    <Button variant="success"> Update <EditIcon /> </Button>
                                                </NavLink>
                                                <NavLink to={`/read/${value._id}`}>
                                                    <Button variant="warning" className='mx-2'> Read <MenuBookIcon /> </Button>
                                                </NavLink>
                                                <NavLink to={`/delete/${value._id}`}>
                                                    <Button variant="danger"> Delete <DeleteIcon /> </Button>
                                                </NavLink>
                                            </td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </Table>
                </Container>
            </div>}

        </>
    );
}

export default HomePage;