import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { vi } from "./index.ts";

describe("vi locale", () => {
  it.each([9, 10, 11])(
    "parses the formatted wide month at index %i",
    (month) => {
      const options = { locale: vi };
      const formatted = format(new Date(2019, month, 10), "LLLL", options);

      expect(parse(formatted, "LLLL", new Date(2019, 0, 1), options)).toEqual(
        new Date(2019, month, 1),
      );
    },
  );
});
