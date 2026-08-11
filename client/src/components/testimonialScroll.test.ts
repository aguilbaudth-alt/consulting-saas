import { describe, expect, it } from "vitest";
import {
  advanceTestimonialOffset,
  TESTIMONIAL_SPEED_PX_PER_SECOND,
} from "./testimonialScroll";

describe("testimonial scrolling", () => {
  it("runs 20% faster than the previous 30 px/s speed", () => {
    expect(TESTIMONIAL_SPEED_PX_PER_SECOND).toBe(36);
  });

  it("advances the offset according to elapsed animation time", () => {
    expect(advanceTestimonialOffset(10, 500)).toBe(28);
  });
});
