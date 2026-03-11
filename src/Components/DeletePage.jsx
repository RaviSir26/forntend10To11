
import { Link, useNavigate, useParams } from 'react-router';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteData } from '../Redux/Slices/CurdSlice';


function DeletePage(props) {
    const {id} = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const[userDelete, setUserDelete] = useState([]);

    const deleteUserData = useSelector((state) => state.allCurd.data);

    useEffect(()=>{
        if(id){
            let deleteId = deleteUserData.filter((ele)=> ele._id == id)
            setUserDelete(deleteId[0]);
        }
    },[id])

    const handleSubmit = (event)=>{
        event.preventDefault();
        dispatch(deleteData(userDelete));
        alert('Your Data Successfully Deleted...');
        navigate('/');
    }

    return (
        <div>
            <div className='d-flex w-100 mt-3 justify-content-center align-items-center'>
                <div className='w-75 border text-white p-3' style={{ borderRadius: "20px", boxShadow: "0px 8px 15px 1px black", backgroundColor: "#f7dc6f " }}>
                    <h1 style={{ textAlign: "center", color: "#d33525" }}><u>User Delete Form</u></h1> <br />
                    <Form onSubmit={handleSubmit}>
                        <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridId">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>User Id</Form.Label>
                                <Form.Control type="number" name='id' placeholder="Enter User Id" disabled value={userDelete._id}  />
                            </Form.Group>

                            <Form.Group as={Col} controlId="formGridName">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>User Name</Form.Label>
                                <Form.Control type="text" name='name' placeholder="Enter User Name" disabled  value={userDelete.student_name} />
                            </Form.Group>
                        </Row>
                        <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridAge">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>User Age</Form.Label>
                                <Form.Control type="number" name='age' placeholder="Enter User Age" disabled value={userDelete.student_age} />
                            </Form.Group>

                            <Form.Group as={Col} controlId="formGridGender">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>User Gender</Form.Label>
                                <Form.Select name='gender' defaultValue="Choose..." disabled value={userDelete.student_gender} >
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
                                <Form.Control type="email" name='email' placeholder="Enter User Email" disabled value={userDelete.student_email} />
                            </Form.Group>
                            <Form.Group as={Col} controlId="formGridPhone">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>User Phone</Form.Label>
                                <Form.Control type="tel" name='phone' placeholder="Enter User Number" disabled value={userDelete.student_phone} />
                            </Form.Group>
                        </Row>
                        <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridAddress">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>User Address</Form.Label>
                                <Form.Control type="text" name='city' placeholder="Enter User Address" disabled value={userDelete.city} />
                            </Form.Group>
                        </Row>
                        <Button variant="danger" type="submit">
                            Delete
                        </Button>
                        <Link to='/'className='mx-2' >
                            <Button variant="primary">Go Back Home </Button>
                        </Link>
                        
                    </Form>
                </div>
            </div>
        </div>
    );
}

export default DeletePage;