import { useEffect, useState } from "react";
import { Alert, Button, Container, Modal, ModalBody, ModalFooter, ModalHeader, Spinner, Table } from 'reactstrap';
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
        setDeleteModal(!deleteModal)
    };
    const handleDelete = () => {
        const rdata = { _id: report_id, email: email }
        dispatch(deleteReport(rdata));
    }

    const myreports = reports.filter((report) =>
        report.email == email &&
        report.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className='app-shell'>
            <Header/>
            <Container className='dashboard-body'>
                <h4 className='page-title'>My reports</h4>
                {isSucess && message && <Alert color="success">{message}</Alert>}
                {isError && message && <Alert color="danger">{message}</Alert>}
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
                                <th>Admin reply</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                myreports.map((report) => {
                                    return (
                                        <tr key={report._id}>
                                            <td>#{report.reportNo}</td>
                                            <td>
                                                <span className='title-link' onClick={() => navigate("/report/" + report._id)}>{report.title}</span>
                                            </td>
                                            <td>{report.type}</td>
                                            <td>{report.building}</td>
                                            <td>{moment(report.createdAt).format("YYYY-MM-DD")}</td>
                                            <td><span className={"status-badge " + report.status.replace(" ", "-").toLowerCase()}>{report.status}</span></td>
                                            <td className='reply-cell'>
                                                {report.replies.length > 0 ? report.replies[report.replies.length - 1].replyMsg : "-"}
                                            </td>
                                            <td className='text-nowrap'>
                                                <Button size="sm" className='btn-edit me-2' disabled={report.status != "Received"} onClick={() => navigate("/edit/" + report._id)}>Edit</Button>
                                                <Button size="sm" color="danger" disabled={report.status != "Received"} onClick={() => toggleDelete(report)}>Delete</Button>
                                            </td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </Table>
                    {isLoading && reports.length == 0 ? <div className='text-center py-4'><Spinner/></div> : null}
                    {!isLoading && myreports.length == 0 ? <div className='text-center text-muted py-4'>You have no reports yet...</div> : null}
                </div>
                <p className='text-muted mt-3'>You can edit or delete a report only while its status is Received.</p>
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
export default MyReports;
