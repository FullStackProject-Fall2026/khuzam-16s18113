import { useEffect, useState } from "react";
import { Alert, Button, Col, Container, FormGroup, Label, Row, Spinner } from 'reactstrap';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import moment from 'moment';
import { FaMapMarkerAlt } from "react-icons/fa";
import Header from './Header';
import { getBuildings } from "../features/BuildingSlice";
import { ReportValidation } from '../validations/ReportValidation';
import { resetReportStatus, updateReport, getReports } from "../features/ReportSlice";

const EditReport = () => {
    let [error, setError] = useState("");
    let [location, setLocation] = useState(null);
    let [locLoading, setLocLoading] = useState(false);
    let { reports, isSaving, isError, message } = useSelector((state) => state.report);
    let { id } = useParams();
    let report = reports.find((r) => r._id == id);
    let dispatch = useDispatch();
    let buildings = useSelector((state) => state.building.buildings);
    let navigate = useNavigate();

    useEffect(() => {
        dispatch(resetReportStatus());
        dispatch(getBuildings());
        if (reports.length == 0)
            dispatch(getReports());
    }, [dispatch, reports.length]);

    const handleLocation = () => {
        setError("");
        if(!navigator.geolocation){
            setError("Location is not supported by your browser");
            return;
        }
        setLocLoading(true);
        navigator.geolocation.getCurrentPosition((position)=>{
            setLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
            setLocLoading(false);
        },
            () => {
                setError("Unable to get Location, Please allow location access");
                setLocation({ lat: 23.58205835993413, lng: 58.43298177478098 });
                setLocLoading(false);
            },
            {
                timeout:10000,enableHighAccuracy:true
            }
        )
    }

    const handleUpdate = async (values) => {
        dispatch(resetReportStatus());
        const rdata = { ...values, _id: report._id, lat: location ? location.lat : report.lat, lng: location ? location.lng : report.lng }
        const result = await dispatch(updateReport(rdata));
        if (updateReport.fulfilled.match(result)) {
            navigate("/myreports");
        }
    }

    if (!report) {
        return (
            <div className='app-shell'>
                <Header/>
                <Container className='dashboard-body text-center'>
                    <Spinner/>
                </Container>
            </div>
        )
    }

    const mapLat = location ? location.lat : (report.lat || 23.58205835993413);
    const mapLng = location ? location.lng : (report.lng || 58.43298177478098);

    return (
        <div className='app-shell'>
            <Header/>
            <Container className='dashboard-body'>
                <h4 className='page-title'>Edit report #{report.reportNo}</h4>
                <div className='card-box form-card'>
                    {error && <Alert color="warning" className="py-2">{error}</Alert>}
                    {isError && message && <Alert color="danger" className="py-2">{message}</Alert>}
                    <Formik
                        initialValues={{
                            title: report.title,
                            type: report.type,
                            department: report.department,
                            building: report.building,
                            room: report.room || '',
                            incidentDate: report.incidentDate ? moment(report.incidentDate).format("YYYY-MM-DD") : '',
                            description: report.description,
                            anonymous: report.anonymous
                        }}
                        validationSchema={ReportValidation}
                        onSubmit={handleUpdate}
                    >
                        <Form>
                            <FormGroup>
                                <Label for="title">Title</Label>
                                <Field name="title" type="text" placeholder="Title" className="form-control"/>
                                <ErrorMessage name="title" component="p" className="field-error"/>
                            </FormGroup>
                            <FormGroup>
                                <Label>Type</Label>
                                <div className='d-flex gap-4'>
                                    <label className='radio-option'><Field type="radio" name="type" value="Complaint"/> Complaint</label>
                                    <label className='radio-option'><Field type="radio" name="type" value="Suggestion"/> Suggestion</label>
                                </div>
                                <ErrorMessage name="type" component="p" className="field-error"/>
                            </FormGroup>
                            <Row>
                                <Col md='6'>
                                    <FormGroup>
                                        <Label for="department">Department</Label>
                                        <Field name="department" as="select" className="form-select">
                                            <option value="">Choose department</option>
                                            <option>IT</option>
                                            <option>Engineering</option>
                                            <option>Business</option>
                                            <option>Applied Sciences</option>
                                            <option>English Language Centre</option>
                                            <option>Student Services</option>
                                        </Field>
                                        <ErrorMessage name="department" component="p" className="field-error"/>
                                    </FormGroup>
                                </Col>
                                <Col md='6'>
                                    <FormGroup>
                                        <Label for="building">Building</Label>
                                        <Field name="building" as="select" className="form-select">
                                            <option value="">Choose building</option>
                                            {
                                                buildings.map((b) => {
                                                    return <option key={b._id}>{b.name}</option>
                                                })
                                            }
                                        </Field>
                                        <ErrorMessage name="building" component="p" className="field-error"/>
                                    </FormGroup>
                                </Col>
                                <Col md='6'>
                                    <FormGroup>
                                        <Label for="room">Class number</Label>
                                        <Field name="room" type="text" maxLength="10" placeholder="e.g. N231" className="form-control"/>
                                        <ErrorMessage name="room" component="p" className="field-error"/>
                                    </FormGroup>
                                </Col>
                                <Col md='6'>
                                    <FormGroup>
                                        <Label for="incidentDate">Incident date</Label>
                                        <Field name="incidentDate" type="date" className="form-control"/>
                                        <ErrorMessage name="incidentDate" component="p" className="field-error"/>
                                    </FormGroup>
                                </Col>
                            </Row>
                            <FormGroup>
                                <Label for="description">Description</Label>
                                <Field name="description" as="textarea" rows="3" maxLength="500" placeholder="Describe the problem" className="form-control"/>
                                <ErrorMessage name="description" component="p" className="field-error"/>
                            </FormGroup>
                            <FormGroup check className='mb-3'>
                                <Field type="checkbox" name="anonymous" id="anonymous" className="form-check-input"/>
                                <Label check for="anonymous">Submit anonymously.</Label>
                            </FormGroup>
                            <Row className='align-items-center'>
                                <Col md='8'>
                                    <iframe className="report-map" src={`https://maps.google.com/maps?q=${mapLat},${mapLng}&z=16&output=embed`} />
                                </Col>
                                <Col md='4' className='d-grid gap-3 mt-3 mt-md-0'>
                                    <Button type="button" className="btn-main" onClick={handleLocation} disabled={locLoading}>
                                        {locLoading ? <Spinner size="sm"/> : <><FaMapMarkerAlt className='me-2'/>{location ? "Location Added" : "Use my current location"}</>}
                                    </Button>
                                    <Button type="submit" className="btn-main" disabled={isSaving}>
                                        {isSaving ? <Spinner size="sm"/> : "Save changes"}
                                    </Button>
                                </Col>
                            </Row>
                        </Form>
                    </Formik>
                </div>
            </Container>
        </div>
    )
}
export default EditReport;
