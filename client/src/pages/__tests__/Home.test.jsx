import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../Home";

describe("Home page", () => {
  const renderHome = () =>
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

  test("renders the welcome heading", () => {
    renderHome();
    expect(
      screen.getByRole("heading", { name: /welcome to my portfolio/i })
    ).toBeInTheDocument();
  });

  test("shows the introduction with my name", () => {
    renderHome();
    expect(screen.getByText(/Noah Marie Giberson/i)).toBeInTheDocument();
  });

  test("has a Learn More link that goes to the About page", () => {
    renderHome();
    expect(
      screen.getByRole("link", { name: /learn more about me/i })
    ).toHaveAttribute("href", "/about");
  });
});
