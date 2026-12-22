import * as yup from 'yup';

export const ReportValidation = yup.object().shape({
    title: yup.string().required("Enter a title..").min(5, "Title must be at least 5 chars"),
    type: yup.string().required("Choose the type.."),
    department: yup.string().required("Choose the department.."),
    building: yup.string().required("Choose the building.."),
    room: yup.string().max(10, "Class number must be less than 10 chars"),
    incidentDate: yup.date().max(new Date(), "Date can not be in the future"),
    description: yup.string().required("Describe the problem..").max(500, "Description must be less than 500 chars"),
});
