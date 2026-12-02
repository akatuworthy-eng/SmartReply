import { render, screen, waitFor } from "@testing-library/react";
import App from "./App";

afterEach(() => {
  jest.restoreAllMocks();
});

test("displays the API status message returned by the backend", async () => {
  jest.spyOn(global, "fetch").mockResolvedValue({
    ok: true,
    json: async () => ({ msg: "SmartReply API running", docs: "/docs" }),
  });

  render(<App />);

  expect(screen.getByRole("status")).toHaveTextContent(/connecting/i);
  await waitFor(() => {
    expect(screen.getByRole("status")).toHaveTextContent("SmartReply API running");
  });
});

test("shows a helpful message when the API request fails", async () => {
  jest.spyOn(global, "fetch").mockRejectedValue(new Error("Network unavailable"));

  render(<App />);

  await waitFor(() => {
    expect(screen.getByRole("status")).toHaveTextContent(
      "Unable to connect to the SmartReply API."
    );
  });
});
