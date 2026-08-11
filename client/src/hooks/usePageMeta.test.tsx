import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { usePageMeta } from "./usePageMeta";

const MetaProbe = ({ title, description }: { title?: string; description?: string }) => {
  usePageMeta(title, description);
  return null;
};

beforeEach(() => {
  document.head.innerHTML = '<meta name="description" content="">';
});

describe("usePageMeta", () => {
  it("updates localized metadata and alternate links", () => {
    render(
      <MemoryRouter
        initialEntries={["/fr/contact"]}
        future={{ v7_relativeSplatPath: true, v7_startTransition: true }}
      >
        <MetaProbe title="Contact" description="Description française" />
      </MemoryRouter>,
    );

    expect(document.title).toBe("Contact | LEANOVEX Consulting");
    expect(document.documentElement.lang).toBe("fr");
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      "content",
      "Description française",
    );
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.leanovex.com/fr/contact",
    );
    expect(document.querySelector('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
      "href",
      "https://www.leanovex.com/en/contact",
    );
    expect(document.querySelector('link[rel="alternate"][hreflang="fr"]')).toHaveAttribute(
      "href",
      "https://www.leanovex.com/fr/contact",
    );
  });
});
