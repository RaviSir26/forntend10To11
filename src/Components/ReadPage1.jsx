import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';

function ReadPage(props) {
    const { id } = useParams();

    const readData = useSelector((state) => state.allCurd.data);

    let singleUserData = readData.filter((userdata) => userdata._id == id);


    return (
        <div className='container mt-5' >
            <h2 className='text-center ' style={{ color: 'red' }}>User Details</h2>
            <section className='container mt-3'>
                <div className='iteamsdetails'>
                    {
                        singleUserData.map((data, index) => {
                            return (
                                    <div className='details' key={index}>
                                        <Table>
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        <div className='items_img mt-2'>
                                                            <img src={`https://backend10to11.onrender.com/uploads/${data.student_photo}`} alt='' />
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <p>
                                                            <strong>User Id : </strong>
                                                            <span>{data._id}</span>
                                                        </p>
                                                        <p>
                                                            <strong>User Name : </strong>
                                                            <span>{data.student_name}</span>
                                                        </p>
                                                        <p>
                                                            <strong>User Email : </strong>
                                                            <span>{data.student_email}</span>
                                                        </p>
                                                        <p>
                                                            <strong>User Phone : </strong>
                                                            <span>{data.student_phone}</span>
                                                        </p>
                                                        <p>
                                                            <strong>User Gender : </strong>
                                                            <span>{data.student_gender}</span>
                                                        </p>

                                                        <p>
                                                            <Link to='/'>
                                                                <Button variant="primary">Go Back Home </Button>
                                                            </Link>
                                                            <Link to={`/update/${data._id}`}>
                                                                <Button variant="warning" className='mx-2'> Edit Data  </Button>
                                                            </Link>
                                                        </p>
                                                    </td>

                                                </tr>
                                            </tbody>
                                        </Table>
                                    </div>
                            )
                        })
                    }
                </div>
            </section>
        </div>
    );
}

export default ReadPage;