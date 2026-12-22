import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import UserSlice from '../features/UserSlice';
import ReportSlice from '../features/ReportSlice';
import Login from '../components/Login';

const renderLogin = () => {
    const store = configureStore({ reducer: { user: UserSlice, report: ReportSlice } });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        </Provider>
    );
};

describe("Login page", () => {
    test("shows error messages when the form is empty", async () => {
        renderLogin();
        await userEvent.click(screen.getByRole("button", { name: /login/i }));
        expect(await screen.findByText("Email is required..")).toBeInTheDocument();
        expect(await screen.findByText("Enter Password..")).toBeInTheDocument();
    });

    test("shows the email error for a wrong email", async () => {
        renderLogin();
        await userEvent.type(screen.getByPlaceholderText("36J1870@utas.edu.om"), "sara");
        await userEvent.type(screen.getByPlaceholderText("Enter password"), "123456");
        await userEvent.click(screen.getByRole("button", { name: /login/i }));
        expect(await screen.findByText("Enter valid email..")).toBeInTheDocument();
    });
});
