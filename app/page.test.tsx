import { render, screen } from "@testing-library/react";
import HomePage from "./page";

describe("HomePage", () => {
  it("renders the product name and workflow context", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { name: "mymind" })).toBeInTheDocument();
    expect(screen.getByText(/Symphony workflow/i)).toBeInTheDocument();
  });
});

