import { useEffect, useState } from "react";
import { Alert, Button, Col, Container, Input, Label, Modal, ModalBody, ModalFooter, ModalHeader, Row, Spinner, Table } from 'reactstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import Header from './Header';
import { getBuildings } from "../features/BuildingSlice";
import { getReports, deleteReport, resetReportStatus } from "../features/ReportSlice";
import { resetReplyStatus } from "../features/ReplySlice";

const AllReports = () => {
    const { reports, search, isLoading, isSucess, isError, message } = useSelector((state) => state.report);
    const reply = useSelector((state) => state.reply);
    const { email, role } = useSelector((state) => state.user.user);
    const dispatch = useDispatch();
    const buildings = useSelector((state) => state.building.buildings);
    const navigate = useNavigate();
    const [deleteModal, setDeleteModal] = useState(false);
    let [report_id, setReportID] = useState("");
    let [reportNo, setReportNo] = useState("");
    let [building, setBuilding] = useState("");
    let [type, setType] = useState("");
    let [status, setStatus] = useState("");

    useEffect(() => {
        if (role != "admin")
            navigate("/home");
        else {
            dispatch(resetReportStatus());
            dispatch(getReports());
            dispatch(getBuildings());
        }
    }, [role, navigate, dispatch]);

    const toggleDelete = (report) => {
        if (report && report._id) {
            setReportID(report._id);
            setReportNo(report.reportNo);
        }
        setDeleteModal(!deleteModal)
    };
    const handleDelete = () => {
        const rdata = { _id: report_id, email: email }
        dispatch(resetReplyStatus());
        dispatch(resetReportStatus());
        dispatch(deleteReport(rdata));
    }

    const filtered = reports.filter((report) =>
        (building == "" || report.building == building) &&
        (type == "" || report.type == type) &&
        (status == "" || report.status == status) &&
        report.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className='app-shell'>
            <Header/>
            <Container className='dashboard-body'>
                <h4 className='page-title'>All Reports</h4>
                {reply.isSucess && reply.message && <Alert color="success">{reply.message}</Alert>}
                {isSucess && message && <Alert color="success">{message}</Alert>}
                {isError && message && <Alert color="danger">{message}</Alert>}
                <Row className='mb-4'>
                    <Col md='3'>
                        <Label className='fw-bold small'>Building</Label>
                        <Input type="select" value={building} onChange={(e) => setBuilding(e.target.value)}>
                            <option value="">All</option>
                            {
                                buildings.map((b) => {
                                    return <option key={b._id}>{b.name}</option>
                                })
                            }
                        </Input>
                    </Col>
                    <Col md='3'>
                        <Label className='fw-bold small'>Type</Label>
                        <Input type="select" value={type} onChange={(e) => setType(e.target.value)}>
                            <option value="">All</option>
                            <option>Complaint</option>
                            <option>Suggestion</option>
                        </Input>
                    </Col>
                    <Col md='3'>
                        <Label className='fw-bold small'>Status</Label>
                        <Input type="select" value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="">All</option>
                            <option>Received</option>
                            <option>Under review</option>
                            <option>Resolved</option>
                        </Input>
                    </Col>
                </Row>
                <div className='card-box table-card'>
                    <Table responsive className='mb-0 report-table'>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Type</th>
                                <th>Building</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                filtered.map((report) => {
                                    return (
                                        <tr key={report._id}>
                                            <td>#{report.reportNo}</td>
                                            <td>{report.title}</td>
                                            <td>{report.type}</td>
                                            <td>{report.building}</td>
                                            <td>{moment(report.createdAt).format("YYYY-MM-DD")}</td>
                                            <td><span className={"status-badge " + report.status.replace(" ", "-").toLowerCase()}>{report.status}</span></td>
                                            <td className='text-nowrap'>
                                                <Button size="sm" className='btn-view me-2' onClick={() => navigate("/report/" + report._id)}>View</Button>
                                                <Button size="sm" color="danger" onClick={() => toggleDelete(report)}>Delete</Button>
                                            </td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </Table>
                    {isLoading && reports.length == 0 ? <div className='text-center py-4'><Spinner/></div> : null}
                    {!isLoading && filtered.length == 0 ? <div className='text-center text-muted py-4'>No reports found...</div> : null}
                </div>
            </Container>

            <Modal isOpen={deleteModal} toggle={toggleDelete} centered className='delete-modal'>
                <ModalHeader>Delete report #{reportNo}?</ModalHeader>
                <ModalBody className='text-center'>
                    Warning: This process is irreversible and can not be reverted once completed
                </ModalBody>
                <ModalFooter className='justify-content-center'>
                    <Button className='btn-main' onClick={toggleDelete}>Cancel</Button>
                    <Button className='btn-main' onClick={() => { toggleDelete(), handleDelete() }}>Delete</Button>
                </ModalFooter>
            </Modal>
        </div>
    )
}
export default AllReports;
