const PREVIOUS_SPEED_PX_PER_SECOND = 30;

export const TESTIMONIAL_SPEED_PX_PER_SECOND = PREVIOUS_SPEED_PX_PER_SECOND * 1.2;

export const advanceTestimonialOffset = (offset: number, elapsedMs: number) =>
  offset + (TESTIMONIAL_SPEED_PX_PER_SECOND * elapsedMs) / 1000;
