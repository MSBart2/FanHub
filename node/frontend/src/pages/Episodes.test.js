import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import Episodes from "./Episodes";
import { episodesApi } from "../services/api";

jest.mock("../services/api", () => ({
  episodesApi: {
    getAll: jest.fn(),
  },
}));

const episode = (id, seasonNumber, title) => ({
  id,
  season_number: seasonNumber,
  season_id: seasonNumber,
  episode_number: id,
  title,
});

const deferred = () => {
  let resolve;
  const promise = new Promise((resolvePromise) => {
    resolve = resolvePromise;
  });
  return { promise, resolve };
};

describe("Episodes season filtering", () => {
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
    jest.clearAllMocks();
  });

  test("A#: filters the loaded list by season instead of serving the all-seasons cache", async () => {
    episodesApi.getAll.mockImplementation((params) => {
      if (params?.season_id) {
        return Promise.resolve({
          data: { data: [episode(2, 2, "Season Two Episode")] },
        });
      }
      return Promise.resolve({
        data: {
          data: [
            episode(1, 1, "Season One Episode"),
            episode(2, 2, "Season Two Episode"),
          ],
        },
      });
    });

    await act(async () => {
      root.render(<Episodes />);
    });

    const seasonTwo = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent === "Season 2",
    );

    await act(async () => {
      seasonTwo.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await Promise.resolve();
    });

    expect(container.textContent).toContain("Season Two Episode");
    expect(container.textContent).not.toContain("Season One Episode");
  });

  test("E#: ignores a slower earlier season response after a newer season is selected", async () => {
    const seasonOne = deferred();
    const seasonTwo = deferred();

    episodesApi.getAll.mockImplementation((params) => {
      if (params?.season_id === 1) return seasonOne.promise;
      if (params?.season_id === 2) return seasonTwo.promise;
      return Promise.resolve({
        data: {
          data: [
            episode(1, 1, "Season One Episode"),
            episode(2, 2, "Season Two Episode"),
          ],
        },
      });
    });

    await act(async () => {
      root.render(<Episodes />);
    });

    const buttons = () => Array.from(container.querySelectorAll("button"));
    const seasonOneButton = buttons().find(
      (button) => button.textContent === "Season 1",
    );
    const seasonTwoButton = buttons().find(
      (button) => button.textContent === "Season 2",
    );

    await act(async () => {
      seasonOneButton.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    await act(async () => {
      seasonTwoButton.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    await act(async () => {
      seasonTwo.resolve({
        data: { data: [episode(2, 2, "Season Two Episode")] },
      });
      await seasonTwo.promise;
    });

    await act(async () => {
      seasonOne.resolve({
        data: { data: [episode(1, 1, "Season One Episode")] },
      });
      await seasonOne.promise;
    });

    expect(container.textContent).toContain("Season Two Episode");
    expect(container.textContent).not.toContain("Season One Episode");
  });
});
