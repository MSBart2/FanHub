import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import CharacterCard from "./CharacterCard";

describe("CharacterCard", () => {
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
  });

  test("A#: renders character image, name, actor, main badge, and status", () => {
    const character = {
      name: "Ada Lovelace",
      image_url: "/ada.jpg",
      actor_name: "Grace Hopper",
      status: "alive",
      is_main_character: true,
    };

    act(() => {
      root.render(<CharacterCard character={character} />);
    });

    const image = container.querySelector("img");
    expect(image).not.toBeNull();
    expect(image.getAttribute("src")).toBe("/ada.jpg");
    expect(image.getAttribute("alt")).toBe("Ada Lovelace");
    expect(container.textContent).toContain("Ada Lovelace");
    expect(container.textContent).toContain("Played by Grace Hopper");
    expect(container.textContent).toContain("alive");
    expect(container.textContent).toContain("MAIN");
  });

  test("A#: renders initials in a placeholder when image_url is empty", () => {
    const character = {
      name: "Mary Jane Watson",
      image_url: "",
      actor_name: null,
      status: null,
      is_main_character: false,
    };

    act(() => {
      root.render(<CharacterCard character={character} />);
    });

    expect(container.querySelector("img")).toBeNull();
    expect(container.textContent).toContain("MJ");
    expect(container.textContent).toContain("Played by Unknown");
    expect(container.textContent).toContain("Unknown");
    expect(container.textContent).not.toContain("MAIN");
  });

  test("A#: calls onClick with the character card value", () => {
    const character = { id: 7, name: "River Song" };
    const onClick = jest.fn();

    act(() => {
      root.render(
        <CharacterCard character={character} onClick={onClick} />,
      );
    });

    act(() => {
      container
        .querySelector("div")
        .dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledWith(character);
  });

  test("E#: falls back to the placeholder and initials for an image load error", () => {
    const character = {
      name: "Ada Lovelace",
      image_url: "/missing.jpg",
    };

    act(() => {
      root.render(<CharacterCard character={character} />);
    });

    const image = container.querySelector("img");
    const placeholder = container.querySelector(
      "[style*='display: none']",
    );

    act(() => {
      image.dispatchEvent(new Event("error", { bubbles: true }));
    });

    expect(image.style.display).toBe("none");
    expect(container.textContent).toContain("AL");
    expect(placeholder.style.display).toBe("flex");
  });

  test("E#: supports missing actor_name, status, image_url, and onClick", () => {
    const character = {
      name: "Solo",
      image_url: null,
      actor_name: null,
      status: null,
      is_main_character: false,
    };

    expect(() => {
      act(() => {
        root.render(<CharacterCard character={character} />);
      });
    }).not.toThrow();

    expect(container.querySelector("img")).toBeNull();
    expect(container.textContent).toContain("S");
    expect(container.textContent).toContain("Played by Unknown");
    expect(container.textContent).toContain("Unknown");
  });

  test("E#: supports the first and last status options and their same-value repeat", () => {
    const alive = { name: "Alive Character", status: "alive" };
    const deceased = { name: "Deceased Character", status: "deceased" };

    act(() => {
      root.render(<CharacterCard character={alive} />);
    });
    expect(container.textContent).toContain("alive");

    act(() => {
      root.render(<CharacterCard character={alive} />);
    });
    expect(container.textContent).toContain("alive");

    act(() => {
      root.render(<CharacterCard character={deceased} />);
    });
    expect(container.textContent).toContain("deceased");
  });

  test("E#: repeated clicks pass the same character each time", () => {
    const character = { id: 8, name: "The Doctor" };
    const onClick = jest.fn();

    act(() => {
      root.render(
        <CharacterCard character={character} onClick={onClick} />,
      );
    });

    const card = container.querySelector("div");
    act(() => {
      card.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      card.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(onClick).toHaveBeenCalledTimes(2);
    expect(onClick).toHaveBeenNthCalledWith(1, character);
    expect(onClick).toHaveBeenNthCalledWith(2, character);
  });
});
