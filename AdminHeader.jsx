import { NavLink, useNavigate } from 'react-router-dom';
import { FaSearch } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { Input } from 'reactstrap';
import { resetStatus } from '../features/UserSlice';
import { setSearch } from '../features/ReportSlice';
import logo from '../assets/utas-logo.png';

const AdminHeader = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const search = useSelector((state) => state.report.search);
    const handleLogout = () => {
        dispatch(resetStatus());
        dispatch(setSearch(""));
        navigate("/", { replace: true });
    }
    return (
        <>
            <header className="app-header admin-header">
                <div className="brand-row" onClick={() => navigate("/allreports")}>
                    <img src={logo} alt="UTAS" className='brand-logo'/>
                    <span className='brand-main'>
                        Student <span className='brand-accent'>Voice</span>
                    </span>
                    <span className='admin-badge'>ADMIN</span>
                </div>
                <nav className='header-links'>
                    <NavLink to="/allreports" className="nav-link-text">Home</NavLink>
                </nav>
                <div className='header-right'>
                    <button className='logout-link' onClick={handleLogout}>Logout</button>
                    <div className='header-search'>
                        <FaSearch className='search-icon'/>
                        <Input type="search" placeholder="Search" value={search}
                            onChange={(e) => dispatch(setSearch(e.target.value))}/>
                    </div>
                </div>
            </header>
        </>
    )
}
export default AdminHeader;
