import {Button, Col, Container, Row} from 'reactstrap';
import Header from './Header';
import { useNavigate } from 'react-router-dom';

const About=()=>{
    const navigate=useNavigate();
    const developers=[
                {name:"Sara",letter:"S",color:"pink",role:"Frontend & Backend Developer",work:"Built login, registration and reset password, the submit and edit report forms with location and map, the buildings list, form validations, tests and Docker."},
        {name:"Khuzam",letter:"K",color:"teal",role:"Frontend & Backend Developer",work:"Built the home page, my reports, the admin pages (all reports, report details, status and reply), the server routes and the deployment."},

    ];

    return(
        <div className='app-shell'>
            <Header/>
            <Container className='dashboard-body'>
                <Row className='justify-content-center'>
                    <Col lg='10'>
                        <div className='text-center mb-5'>
                            <h1 className='team-title'>Meet Our Team</h1>
                            <p>The development team behind the University Portal for Student Reports.</p>
                        </div>
                        {
                            developers.map((dev)=>{
                                return(
                                    <div className='team-member' key={dev.name}>
                                        <div className='text-center'>
                                            <div className={'team-avatar '+dev.color}>{dev.letter}</div>
                                            <h4 className='mt-2'>{dev.name}</h4>
                                        </div>
                                        <div>
                                            <p className='mb-2'>Role: {dev.role}</p>
                                            <p className='mb-0'>{dev.work}</p>
                                        </div>
                                    </div>
                                )
                            })
                        }
                        <div className='d-flex justify-content-end gap-4 mb-5'>
                            <Button className='btn-main' onClick={()=>navigate("/home")}>Back to Home</Button>
                            <Button className='btn-main' onClick={()=>navigate("/myreports")}>View Reports</Button>
                        </div>

                        <h5 className='section-label'>References</h5>
                        <div className='card-box about-card'>
                            <ul className='mb-0'>
                                <li>CSSE4103 Full Stack labs (PostITApp) - UTAS Muscat</li>
                                <li>React - react.dev</li>
                                <li>Redux Toolkit - redux-toolkit.js.org</li>
                                <li>Reactstrap and Bootstrap 5 - reactstrap.github.io</li>
                                <li>Formik and Yup - formik.org</li>
                                <li>Express and Mongoose - expressjs.com, mongoosejs.com</li>
                                <li>MongoDB Atlas - mongodb.com</li>
                                <li>Google Maps embed - maps.google.com</li>
                                <li>Moment.js - momentjs.com</li>
                                <li>React Icons - react-icons.github.io</li>
                            </ul>
                        </div>

                        <h5 className='section-label'>AI Tools Used</h5>
                        <div className='card-box about-card'>
                            <ul className='mb-0'>
                                <li>Claude (Anthropic) - help with page layout from the Figma prototype, debugging errors, and writing the test cases.</li>
                                <li>Claude (Anthropic) - generated the seed file that inserts sample data into the database.</li>
                            </ul>
                        </div>

                    </Col>
                </Row>
            </Container>
        </div>
    )
}
export default About;
