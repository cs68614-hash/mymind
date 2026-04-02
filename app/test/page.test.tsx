import { render, screen } from "@testing-library/react";
import TestPage from "./page";

describe("TestPage", () => {
  it("renders the test page message", () => {
    render(<TestPage />);

    expect(screen.getByText("我是测试页面")).toBeInTheDocument();
  });
});
