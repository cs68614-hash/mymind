import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

  it("toggles between light and dark themes from the top-right control", async () => {
    const user = userEvent.setup();

    render(<HomePage />);

    const toggle = screen.getByRole("button", { name: "Switch to dark theme" });

    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(toggle).toHaveAttribute("aria-pressed", "false");

    await user.click(toggle);

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(
      screen.getByRole("button", { name: "Switch to light theme" }),
    ).toHaveAttribute("aria-pressed", "true");
  });
});
