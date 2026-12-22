import { Button, Container } from 'reactstrap';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle } from "react-icons/fa";
import Header from './Header';

const Success = () => {
    const navigate = useNavigate();
    const lastReportNo = useSelector((state) => state.report.lastReportNo);
    return (
        <div className='app-shell'>
            <Header/>
            <Container className='dashboard-body text-center'>
                <div className='success-icon'>
                    <FaCheckCircle/>
                </div>
                <h4 className='page-title mt-4'>Report Submitted Successfully</h4>
                <p className='success-text'>
                    Your report ID is #{lastReportNo}. You can track its status from your dashboard
                </p>
                <div className='d-flex justify-content-center gap-5 mt-4'>
                    <Button className='btn-main' onClick={() => navigate("/home")}>Back to Home</Button>
                    <Button className='btn-main' onClick={() => navigate("/myreports")}>View Reports</Button>
                </div>
            </Container>
        </div>
    )
}
export default Success;
