import { useSelector } from 'react-redux';
import { Button } from 'reactstrap';
import { useNavigate } from 'react-router-dom';
const User = () => {
    const navigate = useNavigate();
    const userInfo = useSelector((state) => state.user.user);
    return (
        <div className="card-box welcome-card">
            <div>
                <h4 className="mb-1">Welcome back, {userInfo.uname}</h4>
                <p className="mb-0">Report a campus problem or share an idea.</p>
            </div>
            <Button className="btn-accent ms-auto" onClick={() => navigate("/submit")}>Submit new report</Button>
        </div>
    )
}
export default User;
