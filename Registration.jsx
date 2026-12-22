import { Formik, Form, Field, ErrorMessage } from 'formik';
import {Button, Col, Container, FormGroup,Label,Row, Alert} from 'reactstrap';
 
import { RegistrationValidation } from '../validations/RegistrationValidation';
import logo from '../assets/utas-logo.png';
import { useSelector,useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { register,resetStatus } from '../features/UserSlice';
 
const Registration = () => {
    const {isLoading,isError,message}=useSelector((state)=>state.user);
    const dispatch=useDispatch();
    const navigate=useNavigate();
 
    const handleRegister=async(values,{resetForm})=>{
        dispatch(resetStatus());
        const result=await dispatch(register(values));
        if(register.fulfilled.match(result)){
            resetForm();
            navigate("/",{replace:true});
        }
    }
 
    return (
        <div className='registration-page'>
 
            <Container>
 
                <Row className='justify-content-center align-items-center min-vh-100'>
 
                    <Col xs='12' sm='10' md='6' lg='4'>
 
                        <div className='registration-box'>
 
                            <img src={logo} alt="UTAS" className='login-logo'/>
                            <h2 className='text-center mb-0'>Student <span className='text-warning'>Voice</span></h2>
                            <p className='text-center text-muted small'>UTAS Muscat</p>
                            <h4 className='text-center mb-4'>Create account</h4>
 
                            <Formik
                                initialValues={{ uname:'',uid:'',email:'',profile:'',password:'',cpassword:''}}
                                validationSchema={RegistrationValidation}
                                onSubmit={handleRegister}
                            >
 
                                <Form>
                                {isError && (<Alert color="danger">{message}</Alert>)}
                                    <FormGroup>
                                        <Label for="uname">Full name</Label>
                                        <Field name="uname" type="text" placeholder="Enter your name" className="form-control" />
                                        <ErrorMessage name="uname" component="p" style={{ color: 'red' }}/>
 
                                    </FormGroup>
 
                                    <FormGroup>
                                        <Label for="uid">University ID</Label>
                                        <Field name="uid" type="text" placeholder="36J1870" className="form-control" />
                                        <ErrorMessage name="uid" component="p" style={{ color: 'red' }}/>
                                    </FormGroup>

                                    <FormGroup>
                                        <Label for="email">University email</Label>
                                        <Field name="email" type="email" placeholder="36J1870@utas.edu.om" className="form-control"/>
                                        <ErrorMessage name="email" component="p" style={{ color: 'red' }}/>
                                    </FormGroup>
 
                                    <FormGroup>
                                        <Label for="profile">Profile picture (URL) <span className='text-muted small'>optional</span></Label>
                                        <Field name="profile" type="text" placeholder="https://..." className="form-control" />
                                        <ErrorMessage name="profile" component="p" style={{ color: 'red' }}/>
                                    </FormGroup>

                                    <FormGroup>
                                        <Label for="password"> Password</Label>
                                        <Field  name="password" type="password" placeholder="Enter your password"  className="form-control"/>
                                        <ErrorMessage name="password" component="p" style={{ color: 'red' }}/>
 
                                    </FormGroup>
                                    <FormGroup>
                                        <Label for="cpassword">Confirm Password</Label>
                                        <Field name="cpassword" type="password" placeholder="Confirm your password" className="form-control"/>
                                        <ErrorMessage name="cpassword" component="p" style={{ color: 'red' }} />
                                    </FormGroup>
 
                                    <Button color='warning' type='submit' className='w-100' disabled={isLoading}>REGISTER</Button>
 
                                </Form>
                            </Formik>
                            <div className='text-center mt-4'>
                                <span className='text-muted'>Already registered?</span>{" "}
                                <a href="/" className='text-decoration-none fw-bold'>Login</a>
                            </div>
                        </div>
                    </Col>
 
 
                </Row>
 
            </Container>
 
        </div>
    );
};
 
export default Registration;