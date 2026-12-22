import {Alert, Button, Col, Container, FormGroup, Label, Row, Spinner} from 'reactstrap';
import {Formik,Form,Field,ErrorMessage} from 'formik';
import { ResetValidation } from '../validations/ResetValidation';
import { resetPassword,resetStatus } from '../features/UserSlice';
import { useSelector,useDispatch } from 'react-redux';
import logo from '../assets/utas-logo.png';

const ResetPassword =()=>{
    const {isLoading,isSucess,isError,message}=useSelector((state)=>state.user);
    const dispatch=useDispatch();

    const handleReset=async(values,{resetForm})=>{
        dispatch(resetStatus());
        const result=await dispatch(resetPassword(values));
        if(resetPassword.fulfilled.match(result)){
            resetForm();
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
                            <h4 className='text-center mt-3 mb-1'>Reset password</h4>
                            <p className='text-center text-muted small mb-4'>Enter your email and university ID to set a new password.</p>
                            <Formik
                                initialValues={{email:'',uid:'',password:'',cpassword:''}}
                                validationSchema={ResetValidation}
                                onSubmit={handleReset}
                            >
                                <Form>
                                    {isSucess && (
                                        <Alert color="success">
                                            {message}
                                            <a href="/" className='btn btn-success btn-sm d-block mt-2'>Go to login</a>
                                        </Alert>
                                    )}
                                    {isError && (<Alert color="danger">{message}</Alert>)}
                                    <FormGroup>
                                        <Label for="email">University email</Label>
                                        <Field name="email" type="email" placeholder="36J1870@utas.edu.om" className='form-control'/>
                                        <ErrorMessage name="email" component="p" style={{color:'red'}}/>
                                    </FormGroup>
                                    <FormGroup>
                                        <Label for="uid">University ID</Label>
                                        <Field name="uid" type="text" placeholder="36J1870" className='form-control'/>
                                        <ErrorMessage name="uid" component="p" style={{color:'red'}}/>
                                    </FormGroup>
                                    <FormGroup>
                                        <Label for="password">New password</Label>
                                        <Field name="password" type="password" className='form-control'/>
                                        <ErrorMessage name="password" component="p" style={{color:'red'}}/>
                                    </FormGroup>
                                    <FormGroup>
                                        <Label for="cpassword">Confirm new password</Label>
                                        <Field name="cpassword" type="password" className='form-control'/>
                                        <ErrorMessage name="cpassword" component="p" style={{color:'red'}}/>
                                    </FormGroup>
                                    <Button color="primary" type="submit" className='w-100' disabled={isLoading}>
                                        {isLoading?<Spinner size="sm"/>:"RESET PASSWORD"}
                                    </Button>
                                </Form>
                            </Formik>
                            <div className='text-center mt-4'>
                                <a href="/" className='text-decoration-none fw-bold'>Back to login</a>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}
export default ResetPassword;
