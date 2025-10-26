import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import HeroesFromAPI from "./Heroes";
import formatPrice from "./formatPrice";
import axios from "axios";

vi.mock("axios");

describe("formatPrice function", () => {
  it("should format number as price with commas and 2 decimals", () => {
    expect(formatPrice(1234.5)).toBe("$1,234.50");
  });

  it("should support custom currency and decimals", () => {
    expect(formatPrice(99.9, "€", 1)).toBe("€99.9");
  });

  it("should return empty string for invalid input", () => {
    expect(formatPrice("abc")).toBe("");
    expect(formatPrice(NaN)).toBe("");
  });
});

describe("HeroesFromAPI component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders heroes fetched from API", async () => {
    axios.get.mockResolvedValueOnce({
      data: [
        { id: 1, name: "Batman", strength: 90 },
        { id: 2, name: "Superman", strength: 100 },
      ],
    });

    render(<HeroesFromAPI />);

    expect(screen.getByText("No heroes available")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Batman/i)).toBeInTheDocument();
      expect(screen.getByText(/Superman/i)).toBeInTheDocument();
    });
  });

  it("renders error message when API fails", async () => {
    axios.get.mockRejectedValueOnce(new Error("Network Error"));

    render(<HeroesFromAPI />);

    await waitFor(() => {
      expect(screen.getByText("Failed to fetch heroes")).toBeInTheDocument();
    });
  });
});
