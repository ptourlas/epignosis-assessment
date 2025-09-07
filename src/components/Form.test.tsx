import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import Form from "./Form";

import { useStore } from "../store";

// ---- Mocks ----
const deselect = vi.fn();
const refreshUsers = vi.fn();
const updateUser = vi.fn();
const reportAppError = vi.fn();
const extractFormValues = vi.fn();

// control what `useStore` returns per test
vi.mock("../store", () => ({
  useStore: vi.fn(),
}));

vi.mock("../utils/useUsersQuery", () => ({
  useUsersQuery: () => ({ refreshUsers }),
}));

vi.mock("../api/client", () => ({
  updateUser: (...args: any[]) => updateUser(...args),
}));

vi.mock("../utils/extractFormValues", () => ({
  extractFormValues: (...args: any[]) => extractFormValues(...args),
}));

vi.mock("../error/reportAppError", () => ({
  reportAppError: (...args: any[]) => reportAppError(...args),
}));

// Styled-system helpers / css are irrelevant to logic; mock to simple pass-throughs
vi.mock("../../styled-system/patterns", () => ({
  flex: () => "flex",
  stack: () => "stack",
}));
vi.mock("../../styled-system/css", () => ({
  css: () => "css",
  cva: () => () => "btn",
}));

// Helper to set store state per test

//@ts-expect-error testing setup
const setStoreReturn = (value) => {
  //@ts-expect-error testing setup
  (useStore as jest.MockedFunction<any>).mockReturnValue(value);
};

beforeEach(() => {
  vi.clearAllMocks();
});

// ---- Tests ----
describe("<Form />", () => {
  it("renders with defaults and Save disabled until dirty", async () => {
    setStoreReturn({ selectedUser: null, deselect });

    render(<Form />);

    // Inputs exist
    const name = screen.getByLabelText(/name/i) as HTMLInputElement;
    const email = screen.getByLabelText(/email/i) as HTMLInputElement;
    const phone = screen.getByLabelText(/phone/i) as HTMLInputElement;

    expect(name.value).toBe("");
    expect(email.value).toBe("");
    expect(phone.value).toBe("");

    // Save disabled initially, Cancel hidden
    const saveBtn = screen.getByRole("button", { name: /save/i });

    expect(saveBtn).toBeDisabled();
    expect(screen.queryByRole("button", { name: /cancel/i })).toBeNull();

    // Make dirty -> Save enabled, Cancel visible
    await userEvent.type(name, "Ada Lovelace");
    expect(saveBtn).toBeEnabled();
    expect(screen.getByRole("button", { name: /cancel/i })).toBeInTheDocument();
  });

  it("populates fields when selectedUser is provided", async () => {
    const selectedUser = {
      id: "u1",
      name: "Grace Hopper",
      email: "grace@example.com",
      phone: "123",
      address: "Arlington",
      company: "Navy",
    };

    // extractFormValues returns tuples that Form expects
    extractFormValues.mockReturnValue(
      Object.entries(selectedUser).filter(([k]) =>
        ["name", "email", "phone", "address", "company"].includes(k)
      )
    );

    setStoreReturn({ selectedUser, deselect });

    render(<Form />);

    // Values are set by useEffect
    expect((screen.getByLabelText(/name/i) as HTMLInputElement).value).toBe(
      "Grace Hopper"
    );
    expect((screen.getByLabelText(/email/i) as HTMLInputElement).value).toBe(
      "grace@example.com"
    );
    expect((screen.getByLabelText(/phone/i) as HTMLInputElement).value).toBe(
      "123"
    );
    expect((screen.getByLabelText(/address/i) as HTMLInputElement).value).toBe(
      "Arlington"
    );
    expect((screen.getByLabelText(/company/i) as HTMLInputElement).value).toBe(
      "Navy"
    );
  });

  it("shows validation messages for required fields", async () => {
    setStoreReturn({ selectedUser: null, deselect });
    render(<Form />);

    // Save is disabled when pristine; make it dirty with a non-required change
    await userEvent.type(screen.getByLabelText(/email/i), "email@example.com");

    await userEvent.click(screen.getByRole("button", { name: /save/i }));

    // Expect yup messages to appear for name & phone
    expect(await screen.findByText(/name is required!/i)).toBeInTheDocument();
    expect(await screen.findByText(/phone is required!/i)).toBeInTheDocument();

    // Note: address & company are marked required at register level,
    // which will also emit errors even though the schema doesn't require them.
    // If that's unintended, remove `{ required: true }` from register for those fields.
  });
  //   setStoreReturn({ selectedUser: null, deselect });
  //   updateUser.mockResolvedValueOnce(undefined);

  //   render(<Form />);

  //   await userEvent.type(screen.getByLabelText(/name/i), "Linus");
  //   await userEvent.type(screen.getByLabelText(/phone/i), "777");
  //   await userEvent.click(screen.getByRole("button", { name: /save/i }));

  //   // The component calls reportAppError synchronously if no selectedUser
  //   expect(reportAppError).toHaveBeenCalledTimes(1);
  //   expect(reportAppError.mock.calls[0][0]).toBeInstanceOf(Error);
  //   expect(String(reportAppError.mock.calls[0][0].message)).toMatch(
  //     /form submitted without selected user/i
  //   );
  // });

  // it("Cancel resets values and calls deselect", async () => {
  //   setStoreReturn({ selectedUser: null, deselect });

  //   render(<Form />);

  //   const name = screen.getByLabelText(/name/i) as HTMLInputElement;
  //   await userEvent.type(name, "Someone");
  //   const cancel = screen.getByRole("button", { name: /cancel/i });
  //   await userEvent.click(cancel);

  //   expect(deselect).toHaveBeenCalled();
  //   expect(name.value).toBe(""); // reset to defaults
  //   expect(screen.getByRole("button", { name: /save/i })).toBeDisabled(); // not dirty anymore
  // });
});
