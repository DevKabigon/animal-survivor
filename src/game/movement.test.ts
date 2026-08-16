import { describe, expect, it } from "vitest";

import { PLAYER_SPEED } from "./constants";
import { getMovementVelocity } from "./movement";

describe("getMovementVelocity", () => {
  it("moves left at the configured speed while the left key is pressed", () => {
    expect(getMovementVelocity(true, false, false, false)).toEqual({
      x: -PLAYER_SPEED,
      y: 0,
    });
  });

  it("moves right at the configured speed while the right key is pressed", () => {
    expect(getMovementVelocity(false, true, false, false)).toEqual({
      x: PLAYER_SPEED,
      y: 0,
    });
  });

  it("moves vertically without changing horizontal velocity", () => {
    expect(getMovementVelocity(false, false, true, false)).toEqual({
      x: 0,
      y: -PLAYER_SPEED,
    });
    expect(getMovementVelocity(false, false, false, true)).toEqual({
      x: 0,
      y: PLAYER_SPEED,
    });
  });

  it("normalizes diagonal movement to the configured speed", () => {
    const velocity = getMovementVelocity(true, false, true, false);

    expect(Math.hypot(velocity.x, velocity.y)).toBeCloseTo(PLAYER_SPEED);
    expect(velocity.x).toBeLessThan(0);
    expect(velocity.y).toBeLessThan(0);
  });

  it("cancels opposing inputs on the same axis", () => {
    expect(getMovementVelocity(true, true, false, false)).toEqual({ x: 0, y: 0 });
    expect(getMovementVelocity(false, false, true, true)).toEqual({ x: 0, y: 0 });
  });
});
