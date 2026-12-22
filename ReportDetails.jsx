import { useEffect, useState } from "react";
import { Alert, Button, Col, Container, FormGroup, Input, Label, Row, Spinner } from 'reactstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import moment from 'moment';
import Header from './Header';
import { getReports } from "../features/ReportSlice";
import { saveReply, resetReplyStatus } from "../features/ReplySlice";

const ReportDetails = () => {
    const { id } = useParams();
    const { reports, isLoading } = useSelector((state) => state.report);
    const reply = useSelector((state) => state.reply);
    const user = useSelector((state) => state.user.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const report = reports.find((r) => r._id == id);
    let [status, setStatus] = useState("");
    let [replyMsg, setReplyMsg] = useState("");

    useEffect(() => {
        dispatch(resetReplyStatus());
        if (reports.length == 0)
            dispatch(getReports());
    }, [dispatch, reports.length]);

    const handleSave = async () => {
        const rdata = { reportId: report._id, email: user.email, status: status || report.status, replyMsg: replyMsg }
        const result = await dispatch(saveReply(rdata));
        if (saveReply.fulfilled.match(result)) {
            setReplyMsg("");
            dispatch(getReports());
            navigate("/allreports");
        }
    }

    if (!report) {
        return (
            <div className='app-shell'>
                <Header/>
                <Container className='dashboard-body text-center'>
                    {isLoading ? <Spinner/> : <p className='text-muted'>Report not found...</p>}
                </Container>
            </div>
        )
    }

    const canSee = user.role == "admin" || report.email == user.email || report.type == "Suggestion";
    if (!canSee) {
        return (
            <div className='app-shell'>
                <Header/>
                <Container className='dashboard-body text-center'>
                    <p className='text-muted'>This complaint is private.</p>
                </Container>
            </div>
        )
    }

    return (
        <div className='app-shell'>
            <Header/>
            <Container className='dashboard-body'>
                <button className='back-link' onClick={() => user.role == "admin" ? navigate("/allreports") : navigate(-1)}>
                    {user.role == "admin" ? "Back to All Reports" : "Back"}
                </button>
                <h4 className='page-title'>#{report.reportNo} {report.title}</h4>
                <p className='report-meta'>
                    {report.type} - {report.building}{report.room ? " " + report.room : ""} - {moment(report.incidentDate || report.createdAt).format("DD-MM-YYYY")} - {report.anonymous ? "Anonymous" : "by " + report.user[0]?.uname}
                </p>
                <p>{report.description}</p>
                {
                    report.lat && report.lng ? (
                        <iframe className="report-map report-map-lg" src={`https://maps.google.com/maps?q=${report.lat},${report.lng}&z=16&output=embed`} />
                    ) : null
                }
                {
                    report.replies.map((r) => {
                        return (
                            <div className="report-reply" key={r._id}>
                                <div className="reply-title">Admin reply . {moment(r.createdAt).fromNow()}</div>
                                <div>{r.replyMsg}</div>
                            </div>
                        )
                    })
                }
                {
                    user.role == "admin" ? (
                        <div className='mt-4'>
                            {reply.isError && <Alert color="danger">{reply.message}</Alert>}
                            <Row className='align-items-end'>
                                <Col md='5'>
                                    <FormGroup>
                                        <Label className='fw-bold'>Status:</Label>
                                        <Input type="select" value={status || report.status} onChange={(e) => setStatus(e.target.value)}>
                                            <option>Received</option>
                                            <option>Under review</option>
                                            <option>Resolved</option>
                                        </Input>
                                    </FormGroup>
                                </Col>
                            </Row>
                            <Row className='align-items-end'>
                                <Col md='6'>
                                    <FormGroup>
                                        <Label className='fw-bold'>Reply to student:</Label>
                                        <Input type="textarea" rows={3} value={replyMsg} onChange={(e) => setReplyMsg(e.target.value)}/>
                                    </FormGroup>
                                </Col>
                                <Col md='6' className='text-end mb-3'>
                                    <Button className='btn-main' onClick={handleSave} disabled={reply.isSaving}>
                                        {reply.isSaving ? <Spinner size="sm"/> : "Save changes"}
                                    </Button>
                                </Col>
                            </Row>
                        </div>
                    ) : (
                        <p className='mt-4'><span className='fw-bold me-2'>Status:</span>
                            <span className={"status-badge " + report.status.replace(" ", "-").toLowerCase()}>{report.status}</span>
                        </p>
                    )
                }
            </Container>
        </div>
    )
}
export default ReportDetails;
