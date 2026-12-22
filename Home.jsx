import { Container, Input, Spinner, Row, Col } from 'reactstrap';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import Header from './Header';
import { getBuildings } from "../features/BuildingSlice";
import User from './User';
import Avatar from './Avatar';
import { getReports } from '../features/ReportSlice';
 
const Home=()=>{
    const email=useSelector((state)=>state.user.user.email);
    const { reports, search, isLoading } = useSelector((state) => state.report);
    const navigate=useNavigate();
    const dispatch=useDispatch();
    const buildings=useSelector((state)=>state.building.buildings);
    let [building, setBuilding] = useState("");
    let [status, setStatus] = useState("");
 
    useEffect(()=>{
        if(!email)
            navigate("/");
        else
            dispatch(getReports());
            dispatch(getBuildings());
    },[email,navigate,dispatch])

    const suggestions = reports.filter((report) =>
        report.type == "Suggestion" &&
        (building == "" || report.building == building) &&
        (status == "" || report.status == status) &&
        report.title.toLowerCase().includes(search.toLowerCase())
    );
 
    return(
        <>
            <div className='app-shell'>
                <Header/>
                <Container className='dashboard-body'>
                    <User/>
                    <h4 className='page-title mt-4'>Student suggestions</h4>
                    <p className='text-muted'>Complaints stay private: only you and the admin can see them.</p>
                    <div className='filter-row'>
                        <Input type="select" value={building} onChange={(e) => setBuilding(e.target.value)}>
                            <option value="">All buildings</option>
                            {
                                buildings.map((b) => {
                                    return <option key={b._id}>{b.name}</option>
                                })
                            }
                        </Input>
                        <Input type="select" value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="">All statuses</option>
                            <option>Received</option>
                            <option>Under review</option>
                            <option>Resolved</option>
                        </Input>
                    </div>
                    {isLoading && reports.length == 0 ? <div className='text-center py-5'><Spinner/></div> : null}
                    {
                        !isLoading && suggestions.length == 0 ?
                            <div className='card-box p-4 text-center text-muted'>No suggestions yet...</div> : null
                    }
                    <Row>
                        {
                            suggestions.map((report) => {
                                return (
                                    <Col md='6' lg='4' className='mb-4' key={report._id}>
                                    <article className='post-card suggestion-post h-100' onClick={() => navigate("/report/" + report._id)}>
                                        <div className='post-head'>
                                            <Avatar src={report.anonymous ? "" : report.user[0]?.profile} name={report.anonymous ? "?" : report.user[0]?.uname} />
                                            <div>
                                                <div className='post-author'>{report.anonymous ? "Anonymous" : report.user[0]?.uname}</div>
                                                <div className='post-meta'>{report.building} . {moment(report.createdAt).fromNow()}</div>
                                            </div>
                                            <span className={"ms-auto status-badge " + report.status.replace(" ", "-").toLowerCase()}>{report.status}</span>
                                        </div>
                                        <h6 className='suggestion-title'>{report.title}</h6>
                                        <p className='post-msg mb-0'>{report.description}</p>
                                        {
                                            report.replies.length > 0 ? (
                                                <div className='report-reply'>
                                                    <div className='reply-title'>Admin reply</div>
                                                    <div>{report.replies[report.replies.length - 1].replyMsg}</div>
                                                </div>
                                            ) : null
                                        }
                                    </article>
                                    </Col>
                                )
                            })
                        }
                    </Row>
                </Container>
            </div>
        </>
    )
}
export default Home;
