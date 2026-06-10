import { render, screen, fireEvent } from "@testing-library/react";
import { describe, test, expect } from "vitest";

import App from "../App";

/* =========================
   UNIT TEST 1
========================= */

describe("Navbar Test", () => {
  test("renders Sharma Mall title", () => {
    render(<App />);

    const title =
      screen.getByText(/Sharma Mall/i);

    expect(title).toBeDefined();
  });
});

/* =========================
   UNIT TEST 2
========================= */

describe("Products Test", () => {
  test("renders products page link", () => {
    render(<App />);

    const productsLink =
      screen.getByText(/Products/i);

    expect(productsLink).toBeDefined();
  });
});

/* =========================
   INTEGRATION TEST
========================= */

describe("Navigation Test", () => {
  test("click products link", () => {
    render(<App />);

    const productsLink =
      screen.getByText(/Products/i);

    fireEvent.click(productsLink);

    expect(productsLink).toBeDefined();
  });
});