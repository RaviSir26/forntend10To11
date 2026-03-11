
import { Link, useNavigate, useParams } from 'react-router';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { insertData, updateData } from '../Redux/Slices/CurdSlice';

function UpdatePage(props) {

    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [file, setFile] = useState(null);
    const [userUpdate, setUserUpdate] = useState({
        _id: id,
        student_name: "",
        student_gender: "",
        student_email: "",
        student_phone: "",
        student_photo: ""
    });
    
    const readData = useSelector((state) => state.allCurd.data);

    useEffect(() => {
        if (id) {
            let updateId = readData.filter((ele) => ele._id == id)
            setUserUpdate(updateId[0]);
        }
    }, [id])

    const handleSubmit = (event) => {
        event.preventDefault();
        let formData = new FormData();
        formData.append('student_photo', file);
        
        formData.append('student_name', userUpdate.student_name);
        formData.append('student_gender', userUpdate.student_gender);
        formData.append('student_email', userUpdate.student_email);
        formData.append('student_phone', userUpdate.student_phone);

        dispatch(updateData({id, formData}));
        alert('Your Data Successfully Updated...');
        navigate('/');
    }

    return (
        <div>
            <h1 style={{ textAlign: "center", color: "#d33525" }}><u>User Update Form</u></h1>
            <div className='d-flex w-100 mt-3 justify-content-center align-items-center'>
                <div className='w-75 border text-white p-3' style={{ borderRadius: "20px", boxShadow: "0px 8px 15px 1px black", backgroundColor: "#f7dc6f " }}>

                    <Form onSubmit={handleSubmit}>
                        <div>
                            <img src={`https://nodedatabasecurd.onrender.com/uploads/${userUpdate.student_photo}`} alt="" className='photo_box' />
                        </div>
                        <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridId">
                                <Form.Label style={{ fontSize: "1.1rem", color: "black" }}>User Id</Form.Label>
                                <Form.Control type="number" name='id' placeholder="Enter User Id" disabled value={userUpdate._id} onChange={(e) => setUserUpdate({ ...userUpdate, _id: e.target.value })} />
                            </Form.Group>

                            <Form.Group as={Col} controlId="formGridName">
                                <Form.Label style={{ fontSize: "1.1rem", color: "black" }}>User Name</Form.Label>
                                <Form.Control type="text" name='name' placeholder="Enter User Name" required value={userUpdate.student_name} onChange={(e) => setUserUpdate({ ...userUpdate, student_name: e.target.value })} />
                            </Form.Group>
                        </Row>
                        <Row className="mb-3">
                            {/* <Form.Group as={Col} controlId="formGridAge">
                                <Form.Label style={{ fontSize: "1.1rem", color: "black" }}>User Age</Form.Label>
                                <Form.Control type="number" name='age' placeholder="Enter User Age" required value={userUpdate.age} onChange={(e)=> setUserUpdate({...userUpdate, age: e.target.value})}/>
                            </Form.Group> */}

                            <Form.Group as={Col} controlId="formGridGender">
                                <Form.Label style={{ fontSize: "1.1rem", color: "black" }}>User Gender</Form.Label>
                                <Form.Select name='gender' defaultValue="Choose..." required value={userUpdate.student_gender} onChange={(e) => setUserUpdate({ ...userUpdate, student_gender: e.target.value })}>
                                    <option>Choose...</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Others</option>
                                </Form.Select>
                            </Form.Group>
                        </Row>
                        <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridEmail">
                                <Form.Label style={{ fontSize: "1.1rem", color: "black" }}>User Email</Form.Label>
                                <Form.Control type="email" name='email' placeholder="Enter User Email" required value={userUpdate.student_email} onChange={(e) => setUserUpdate({ ...userUpdate, student_email: e.target.value })} />
                            </Form.Group>
                            <Form.Group as={Col} controlId="formGridPhone">
                                <Form.Label style={{ fontSize: "1.1rem", color: "black" }}>User Phone</Form.Label>
                                <Form.Control type="tel" name='phone' placeholder="Enter User Number" required value={userUpdate.student_phone} onChange={(e) => setUserUpdate({ ...userUpdate, student_phone: e.target.value })} />
                            </Form.Group>
                        </Row>
                        {/* <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridAddress">
                                <Form.Label style={{ fontSize: "1.1rem", color: "black" }}>User Address</Form.Label>
                                <Form.Control type="text" name='city' placeholder="Enter User Address" required value={userUpdate.city} onChange={(e)=> setUserUpdate({...userUpdate, city: e.target.value})}/>
                            </Form.Group>
                        </Row> */}
                          <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridAddress">
                                <Form.Label style={{ fontSize: "1.3rem", color: "black" }}>Upload Photo</Form.Label>
                                <Form.Control type="file" name='photo'  onChange={(e) => setFile(e.target.files[0])} />
                            </Form.Group>
                        </Row>
                        <Button variant="success" type="submit">
                            Submit
                        </Button>
                        <Link to='/' className='mx-2' >
                            <Button variant="primary">Go Back Home </Button>
                        </Link>

                    </Form>
                </div>
            </div>
        </div>
    );
}

export default UpdatePage;