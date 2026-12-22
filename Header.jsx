import { NavLink, useNavigate } from 'react-router-dom';
import { FaSearch } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { Input } from 'reactstrap';
import { resetStatus } from '../features/UserSlice';
import { setSearch } from '../features/ReportSlice';
import logo from '../assets/utas-logo.png';
import AdminHeader from './AdminHeader';

const Header = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const search = useSelector((state) => state.report.search);
    const role = useSelector((state) => state.user.user.role);
    const handleLogout = () => {
        dispatch(resetStatus());
        dispatch(setSearch(""));
        navigate("/", { replace: true });
    }
    if (role == "admin") {
        return <AdminHeader/>
    }
    return (
        <>
            <header className="app-header">
                <div className="brand-row" onClick={() => navigate("/home")}>
                    <img src={logo} alt="UTAS" className='brand-logo'/>
                    <span className='brand-main'>
                        Student <span className='brand-accent'>Voice</span>
                    </span>
                </div>
                <nav className='header-links'>
                    <NavLink to="/home" className="nav-link-text">Home</NavLink>
                    <NavLink to="/submit" className="nav-link-text">Submit Report</NavLink>
                    <NavLink to="/myreports" className="nav-link-text">My Reports</NavLink>
                    <NavLink to="/about" className="nav-link-text">About</NavLink>
                </nav>
                <div className='header-right'>
                    <div className='header-search'>
                        <FaSearch className='search-icon'/>
                        <Input type="search" placeholder="Search" value={search}
                            onChange={(e) => dispatch(setSearch(e.target.value))}/>
                    </div>
                    <button className='logout-link' onClick={handleLogout}>Logout</button>
                </div>
            </header>
        </>
    )
}
export default Header;
