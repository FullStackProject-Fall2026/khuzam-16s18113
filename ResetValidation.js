import * as yup from 'yup';

export const ResetValidation = yup.object().shape({
    email: yup.string().required("email is required..").email("Enter valid email.."),
    uid: yup.string().required("university ID is required.."),
    password: yup.string().required("enter new password..").min(6, "password must be 6 chars").max(9, "password must be less than 10 chars"),
    cpassword: yup.string().required("confirm new password..").oneOf([yup.ref("password")], "passwords must match"),
});
