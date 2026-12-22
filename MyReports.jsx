import { useEffect, useState } from "react";
import { Alert, Button, Container, Modal, ModalBody, ModalFooter, ModalHeader, Spinner, Row, Col, Card, CardBody, CardTitle } from 'reactstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import Header from './Header';
import { getReports, deleteReport } from "../features/ReportSlice";
const MyReports = () => {
 const { reports, search, isLoading, isSucess, isError, message } = useSelector((state) => state.report);
 const email = useSelector((state) => state.user.user.email);
 const dispatch = useDispatch();
 const navigate = useNavigate();
 const [deleteModal, setDeleteModal] = useState(false);
 let [report_id, setReportID] = useState("");
 let [reportNo, setReportNo] = useState("");
 useEffect(() => {
   dispatch(getReports());
 }, [dispatch]);
 const toggleDelete = (report) => {
   if (report && report._id) {
     setReportID(report._id);
     setReportNo(report.reportNo);
   }
   setDeleteModal(!deleteModal);
 };
 const handleDelete = () => {
   const rdata = { _id: report_id, email: email };
   dispatch(deleteReport(rdata));
 };
 const myreports = reports.filter((report) =>
   report.email == email &&
   report.title.toLowerCase().includes(search.toLowerCase())
 );
 return (
<div className='app-shell'>
<Header />
<Container className='dashboard-body'>
<h4 className='page-title'>My reports</h4>
       {isSucess && message && <Alert color="success">{message}</Alert>}
       {isError && message && <Alert color="danger">{message}</Alert>}
<Row className="g-3">
         {myreports.map((report) => {
           const isResolved = report.status === "Resolved";
           return (
<Col md="4" sm="6" xs="12" key={report._id}>
<Card className="card-box h-100 shadow-sm">
<CardBody className="d-flex flex-column justify-content-between">
<div>
<div className="d-flex justify-content-between align-items-center mb-2">
<span className="fw-bold text-muted">#{report.reportNo}</span>
<span className={"status-badge " + report.status.replace(" ", "-").toLowerCase()}>
                         {report.status}
</span>
</div>
<CardTitle
                       tag="h5"
                       className="title-link mb-2"
                       style={{ cursor: "pointer" }}
                       onClick={() => navigate("/report/" + report._id)}
>
                       {report.title}
</CardTitle>
<p className="mb-1"><strong>Type:</strong> {report.type}</p>
<p className="mb-1"><strong>Building:</strong> {report.building}</p>
<p className="mb-1"><strong>Date:</strong> {moment(report.createdAt).format("YYYY-MM-DD")}</p>
<p className="mb-2">
<strong>Admin reply:</strong>{" "}
                       {report.replies.length > 0 ? report.replies[report.replies.length - 1].replyMsg : "-"}
</p>
</div>
<div className="mt-2 pt-2 border-top">
                     {!isResolved ? (
<div className="d-flex gap-2">
<Button
                           size="sm"
                           className="btn-edit"
                           disabled={report.status != "Received"}
                           onClick={() => navigate("/edit/" + report._id)}
>
                           Edit
</Button>
<Button
                           size="sm"
                           color="danger"
                           disabled={report.status != "Received"}
                           onClick={() => toggleDelete(report)}
>
                           Delete
</Button>
</div>
                     ) : (
<small className="text-muted">Resolved reports cannot be edited or deleted.</small>
                     )}
</div>
</CardBody>
</Card>
</Col>
           );
         })}
</Row>
       {isLoading && reports.length == 0 ? <div className='text-center py-4'><Spinner /></div> : null}
       {!isLoading && myreports.length == 0 ? <div className='text-center text-muted py-4'>You have no reports yet...</div> : null}
<p className='text-muted mt-3'>You can edit or delete a report only while its status is Received.</p>
</Container>
<Modal isOpen={deleteModal} toggle={toggleDelete} centered className='delete-modal'>
<ModalHeader>Delete report #{reportNo}?</ModalHeader>
<ModalBody className='text-center'>
         Warning: This process is irreversible and can not be reverted once completed
</ModalBody>
<ModalFooter className='justify-content-center'>
<Button className='btn-main' onClick={toggleDelete}>Cancel</Button>
<Button className='btn-main' onClick={() => { toggleDelete(); handleDelete(); }}>Delete</Button>
</ModalFooter>
</Modal>
</div>
 );
};
export default MyReports;
