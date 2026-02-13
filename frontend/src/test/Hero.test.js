import { render, screen } from "@testing-library/react";
import Hero from "../landing_page/home/Hero";
import "testing-library/jest-dom/extend-expect";

describe("Hero component", () => {
  test("renders Hero component correctly", () => {
    render(<Hero />);
    const heroImage = screen.getByAltText("hero-img");
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "media/images/homeHero.png");
  });
});
