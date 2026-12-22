import { describe, test, expect } from 'vitest';
import reducer, { setSearch, updateReport, deleteReport, saveReport } from '../features/ReportSlice';

const start = {
    reports: [
        { _id: "a1", reportNo: 101, title: "Computer not working", description: "old", status: "Received" },
        { _id: "a2", reportNo: 102, title: "More study spaces", description: "tables", status: "Under review" },
    ],
    search: "",
    lastReportNo: null,
    isLoading: false, isSucess: false, isError: false, isSaving: false, message: ""
};

describe("ReportSlice reducer", () => {
    test("setSearch saves the search text", () => {
        const state = reducer(start, setSearch("library"));
        expect(state.search).toBe("library");
    });

    test("deleteReport removes the report and keeps the message", () => {
        const state = reducer(start, { type: deleteReport.fulfilled.type, payload: { _id: "a1", message: "Report #101 deleted successfully" } });
        expect(state.reports).toHaveLength(1);
        expect(state.reports[0]._id).toBe("a2");
        expect(state.message).toBe("Report #101 deleted successfully");
    });

    test("updateReport changes only the edited report", () => {
        const payload = { report: { _id: "a1", reportNo: 101, title: "Computer not working in Lab 1", description: "new" }, message: "Report #101 updated successfully" };
        const state = reducer(start, { type: updateReport.fulfilled.type, payload });
        expect(state.reports[0].title).toBe("Computer not working in Lab 1");
        expect(state.reports[0].status).toBe("Received");
        expect(state.reports[1].title).toBe("More study spaces");
    });

    test("saveReport keeps the new report number for the success page", () => {
        const state = reducer(start, { type: saveReport.fulfilled.type, payload: { report: { reportNo: 108 }, message: "Report Sent" } });
        expect(state.lastReportNo).toBe(108);
        expect(state.isSucess).toBe(true);
    });
});
