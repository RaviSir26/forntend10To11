import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { insertData } from '../Redux/Slices/CurdSlice';
import { Navigate, useNavigate } from 'react-router';

function CreatePage(props) {

    const [file, setFile] = useState(null);
    const [userData, setUserData] = useState({
        _id: "",
        student_name: "",
        student_age: "",
        student_gender: "",
        student_email: "",
        student_phone: ""
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        let formData = new FormData();
        formData.append('student_photo', file);
        formData.append('_id', userData._id);
        formData.append('student_name', userData.student_name);
        formData.append('student_age', userData.student_age);
        formData.append('student_gender', userData.student_gender);
        formData.append('student_email', userData.student_email);
        formData.append('student_phone', userData.student_phone);

        dispatch(insertData(formData));
        alert('Your Registration successfully...');
        navigate('/');
    }
    return (
        <div>
            <div className='d-flex w-100 mt-3 justify-content-center align-items-center'>
                <div className='w-75 border text-white p-3' style={{ borderRadius: "20px", boxShadow: "0px 8px 15px 1px black", backgroundColor: "#f7dc6f " }}>
                    <h1 style={{ textAlign: "center", color: "#d33525" }}><u>User Registration Form</u></h1> <br />
                    <Form onSubmit={handleSubmit}>
                        <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridId">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>User Id</Form.Label>
                                <Form.Control type="number" name='id' placeholder="Enter User Id" required onChange={(e) => setUserData({ ...userData, _id: e.target.value })} />
                            </Form.Group>

                            <Form.Group as={Col} controlId="formGridName">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>User Name</Form.Label>
                                <Form.Control type="text" name='name' placeholder="Enter User Name" required onChange={(e) => setUserData({ ...userData, student_name: e.target.value })} />
                            </Form.Group>
                        </Row>
                        <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridAge">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>User Age</Form.Label>
                                <Form.Control type="number" name='age' placeholder="Enter User Age" required onChange={(e)=> setUserData({...userData, student_age: e.target.value})}  />
                            </Form.Group>

                            <Form.Group as={Col} controlId="formGridGender">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>User Gender</Form.Label>
                                <Form.Select name='gender' defaultValue="Choose..." required onChange={(e) => setUserData({ ...userData, student_gender: e.target.value })} >
                                    <option>Choose...</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Others</option>
                                </Form.Select>
                            </Form.Group>
                        </Row>
                        <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridEmail">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>User Email</Form.Label>
                                <Form.Control type="email" name='email' placeholder="Enter User Email" required onChange={(e) => setUserData({ ...userData, student_email: e.target.value })} />
                            </Form.Group>
                            <Form.Group as={Col} controlId="formGridPhone">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>User Phone</Form.Label>
                                <Form.Control type="tel" name='phone' placeholder="Enter User Number" required onChange={(e) => setUserData({ ...userData, student_phone: e.target.value })} />
                             </Form.Group>
                        </Row>
                        
                        <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridAddress">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>Upload Photo</Form.Label>
                                <Form.Control type="file" name='photo' required onChange={(e) => setFile(e.target.files[0])} />
                            </Form.Group>
                        </Row>
                        <Button variant="primary" type="submit">
                            Submit
                        </Button>
                    </Form>
                </div>
            </div>
        </div>
    );
}

export default CreatePage;