import { describe, test, expect } from 'vitest';
import { LoginValidation } from '../validations/LoginValidation';
import { RegistrationValidation } from '../validations/RegistrationValidation';
import { ReportValidation } from '../validations/ReportValidation';

describe("Validations", () => {
    test("Login rejects a wrong email and a short password", async () => {
        await expect(LoginValidation.validate({ email: "sara", password: "123456" })).rejects.toThrow("Enter valid email..");
        await expect(LoginValidation.validate({ email: "36j1870@utas.edu.om", password: "123" })).rejects.toThrow("Password must be 6 chars");
        await expect(LoginValidation.isValid({ email: "36j1870@utas.edu.om", password: "123456" })).resolves.toBe(true);
    });

    test("Registration needs matching passwords and a university ID", async () => {
        const user = { uname: "Sara", uid: "36J1870", email: "36j1870@utas.edu.om", password: "123456", cpassword: "654321" };
        await expect(RegistrationValidation.validate(user)).rejects.toThrow("passwords must match");
        await expect(RegistrationValidation.validate({ ...user, cpassword: "123456", uid: "" })).rejects.toThrow("university ID is required..");
        await expect(RegistrationValidation.isValid({ ...user, cpassword: "123456" })).resolves.toBe(true);
    });

    test("Report needs a type and can not have a future incident date", async () => {
        const report = { title: "Projector broken", type: "Complaint", department: "IT", building: "Building B", description: "No image." };
        await expect(ReportValidation.validate({ ...report, type: "" })).rejects.toThrow("Choose the type..");
        const future = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
        await expect(ReportValidation.validate({ ...report, incidentDate: future })).rejects.toThrow("Date can not be in the future");
        await expect(ReportValidation.isValid({ ...report, incidentDate: new Date("2026-01-10") })).resolves.toBe(true);
    });
});
