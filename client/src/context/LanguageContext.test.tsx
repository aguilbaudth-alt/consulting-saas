import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "./LanguageContext";
import { LANG_STORAGE_KEY, useLanguage } from "./useLanguage";

const LanguageProbe = () => {
  const { language, setLanguage } = useLanguage();
  const location = useLocation();

  return (
    <>
      <span data-testid="language">{language}</span>
      <span data-testid="location">
        {location.pathname}
        {location.search}
        {location.hash}
      </span>
      <button type="button" onClick={() => setLanguage("fr")}>
        Français
      </button>
    </>
  );
};

describe("LanguageProvider", () => {
  it("derives the language from the URL and persists it", () => {
    render(
      <MemoryRouter initialEntries={["/fr/contact"]}>
        <LanguageProvider>
          <LanguageProbe />
        </LanguageProvider>
      </MemoryRouter>,
    );

    expect(screen.getByTestId("language")).toHaveTextContent("fr");
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe("fr");
    expect(document.documentElement.lang).toBe("fr");
  });

  it("changes language while preserving the route, query, and hash", () => {
    render(
      <MemoryRouter initialEntries={["/en/portfolio/example?source=test#details"]}>
        <LanguageProvider>
          <LanguageProbe />
        </LanguageProvider>
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Français" }));

    expect(screen.getByTestId("language")).toHaveTextContent("fr");
    expect(screen.getByTestId("location")).toHaveTextContent(
      "/fr/portfolio/example?source=test#details",
    );
  });

  it("supports German routes and persists the selected language", () => {
    render(
      <MemoryRouter initialEntries={["/de/about"]}>
        <LanguageProvider>
          <LanguageProbe />
        </LanguageProvider>
      </MemoryRouter>,
    );

    expect(screen.getByTestId("language")).toHaveTextContent("de");
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe("de");
    expect(document.documentElement.lang).toBe("de");
  });
});
