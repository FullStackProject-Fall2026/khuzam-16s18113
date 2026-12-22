import {Alert, Button, Col, Container, FormGroup, Label, Row, Spinner} from 'reactstrap';
import {Formik,Form,Field,ErrorMessage} from 'formik';
import { LoginValidation } from '../validations/LoginValidation';
import { login,resetStatus } from '../features/UserSlice';
import { useSelector,useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/utas-logo.png';

const Login =()=>{
    
    const {isLoading,isError,message}=useSelector((state)=>state.user);
    const dispatch=useDispatch();
    const navigate=useNavigate();

    const handleLogin=async(values,{resetForm})=>{
        dispatch(resetStatus());
        const result=await dispatch(login(values));
        if(login.fulfilled.match(result)){
            resetForm();
            if(result.payload.user.role=="admin")
                navigate("/allreports",{replace:true});
            else
                navigate("/home",{replace:true});
        }
    }

    return(
        <div className='login-page'>
            <Container>
                <Row className='justify-content-center align-items-center min-vh-100'>
                    <Col xs="12" sm="10" md="6" lg="4">
                        <div className='login-box'>
                            <img src={logo} alt="UTAS" className='login-logo'/>
                            <h2 className='text-center mb-0'>Student <span className='text-warning'>Voice</span></h2>
                            <p className='text-center text-muted small'>UTAS Muscat</p>
                            <h4 className='text-center mb-4'>Login</h4>
                            <Formik
                                initialValues={{email:'',password:''}}
                                validationSchema={LoginValidation}
                                onSubmit={handleLogin}
                            >
                                {()=>(
                                   <Form>
                                    {isError && (<Alert color="danger">{message}</Alert>)}
                                    <FormGroup>
                                        <Label for="email">University Email</Label>
                                        <Field name="email" type="email" placeholder="36J1870@utas.edu.om" className='form-control'/>
                                        <ErrorMessage name="email" component="p" style={{color:'red'}}/>
                                    </FormGroup>
                                    <FormGroup>
                                        <Label for="password">Password</Label>
                                        <Field name="password" type="password" placeholder="Enter password" className='form-control'/>
                                        <ErrorMessage name="password" component="p" style={{color:'red'}}/>
                                    </FormGroup>
                                    <Button color="primary" type="submit" className='w-100' disabled={isLoading}>
                                        {isLoading?(<>
                                        <Spinner size="sm" className='me-2'>Authenticating...</Spinner>
                                        </>):("LOGIN")}
                                       </Button>
                                </Form> 
                                )}
                                
                            </Formik>
                            <div className='text-center mt-3'>
                                <a href="/reset" className='text-decoration-none small'>Forgot Password?</a>
                            </div>
                            <div className='text-center mt-2'>
                                <span className='text-muted'>Don't have an account?</span>{" "}
                                <a href="/register" className='text-decoration-none fw-bold'>
                                   
                                        Register Now
                                   
                                </a>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}
export default Login;