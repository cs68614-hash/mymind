import { render, screen } from "@testing-library/react";
import HomePage from "./page";

describe("HomePage", () => {
  it("renders the product name, workflow context, and footer links", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { name: "mymind" })).toBeInTheDocument();
    expect(screen.getByText(/Symphony workflow/i)).toBeInTheDocument();
    expect(
      screen.getByText(
        /A Symphony and harness engineering playground for testing autonomous issue delivery\./i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "GitHub Repository" }),
    ).toHaveAttribute("href", "https://github.com/cs68614-hash/mymind");
    expect(screen.getByRole("link", { name: "Workflow Setup" })).toHaveAttribute(
      "href",
      "https://github.com/cs68614-hash/mymind/blob/main/WORKFLOW.md",
    );
  });
});
