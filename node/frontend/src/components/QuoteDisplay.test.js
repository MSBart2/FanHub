import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import QuoteDisplay from "./QuoteDisplay";

describe("QuoteDisplay", () => {
  let container;
  let root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    jest.restoreAllMocks();
  });

  test("A#: renders quote text, character, episode, and episode number", async () => {
    const quote = {
      id: 7,
      quote_text: "Nobody puts Baby in a corner.",
      character_name: "Johnny",
      episode_title: "The Finale",
      season_number: 2,
      episode_number: 4,
      likes_count: 3,
    };

    await act(async () => {
      root.render(<QuoteDisplay quote={quote} />);
    });

    expect(container.textContent).toContain("Nobody puts Baby in a corner.");
    expect(container.textContent).toContain("Johnny");
    expect(container.textContent).toContain("The Finale");
    expect(container.textContent).toContain("(S2E4)");
    expect(container.textContent).toContain("🤍 3");
  });

  test("A#: renders optional context and the famous-quote badge", async () => {
    const quote = {
      id: 8,
      quote_text: "A famous line",
      context: "At the wedding",
      is_famous: true,
    };

    await act(async () => {
      root.render(<QuoteDisplay quote={quote} />);
    });

    expect(container.textContent).toContain("Context: At the wedding");
    expect(container.textContent).toContain("⭐ Famous Quote");
  });

  test("A#: hides character and episode attribution when explicitly disabled", async () => {
    const quote = {
      id: 9,
      quote_text: "Anonymous quote",
      character_name: "Hidden Character",
      episode_title: "Hidden Episode",
    };

    await act(async () => {
      root.render(
        <QuoteDisplay
          quote={quote}
          showCharacter={false}
          showEpisode={false}
        />,
      );
    });

    expect(container.textContent).not.toContain("Hidden Character");
    expect(container.textContent).not.toContain("Hidden Episode");
  });

  test("A#: calls onLike once, increments likes, and disables the like button", async () => {
    const onLike = jest.fn().mockResolvedValue(undefined);
    const quote = {
      id: 10,
      quote_text: "Like this quote",
      likes_count: 5,
    };

    await act(async () => {
      root.render(<QuoteDisplay quote={quote} onLike={onLike} />);
    });

    const button = container.querySelector("button");
    await act(async () => {
      button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await Promise.resolve();
    });

    expect(onLike).toHaveBeenCalledTimes(1);
    expect(onLike).toHaveBeenCalledWith(10);
    expect(button.textContent).toContain("❤️ 6");
    expect(button.disabled).toBe(true);

    await act(async () => {
      button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(onLike).toHaveBeenCalledTimes(1);
  });

  test("E#: keeps the quote unchanged when onLike rejects", async () => {
    const error = new Error("like failed");
    const onLike = jest.fn().mockRejectedValue(error);
    const consoleError = jest.spyOn(console, "error").mockImplementation(() => {});
    const quote = {
      id: 11,
      quote_text: "Do not update on failure",
      likes_count: 2,
    };

    await act(async () => {
      root.render(<QuoteDisplay quote={quote} onLike={onLike} />);
    });

    const button = container.querySelector("button");
    await act(async () => {
      button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await Promise.resolve();
    });

    expect(onLike).toHaveBeenCalledWith(11);
    expect(button.textContent).toContain("🤍 2");
    expect(button.disabled).toBe(false);
    expect(consoleError).toHaveBeenCalledWith("Failed to like quote:", error);
  });

  test("E#: increments locally when no onLike callback is provided", async () => {
    const quote = {
      id: 14,
      quote_text: "Local like",
      likes_count: 0,
    };

    await act(async () => {
      root.render(<QuoteDisplay quote={quote} />);
    });

    const button = container.querySelector("button");
    await act(async () => {
      button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await Promise.resolve();
    });

    expect(button.textContent).toContain("❤️ 1");
    expect(button.disabled).toBe(true);
  });

  test("E#: handles empty optional fields and missing likes count", async () => {
    const quote = {
      id: 12,
      quote_text: "Minimal quote",
      character_name: null,
      episode_title: "",
      context: null,
      likes_count: null,
      is_famous: false,
    };

    await act(async () => {
      root.render(
        <QuoteDisplay
          quote={quote}
          showCharacter={null}
          showEpisode={null}
        />,
      );
    });

    expect(container.textContent).toContain("Minimal quote");
    expect(container.textContent).toContain("🤍 0");
    expect(container.textContent).not.toContain("Context:");
    expect(container.textContent).not.toContain("⭐ Famous Quote");
  });

  test("E#: omits episode number unless both season and episode numbers exist", async () => {
    const quote = {
      id: 13,
      quote_text: "Partial episode data",
      episode_title: "A Placeholder",
      season_number: 1,
      episode_number: null,
    };

    await act(async () => {
      root.render(<QuoteDisplay quote={quote} />);
    });

    expect(container.textContent).toContain("A Placeholder");
    expect(container.textContent).not.toContain("(S");
  });
});
