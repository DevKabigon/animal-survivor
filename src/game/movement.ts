import { PLAYER_SPEED } from "./constants";

export type MovementVelocity = {
  x: number;
  y: number;
};

export function getMovementVelocity(
  leftPressed: boolean,
  rightPressed: boolean,
  upPressed: boolean,
  downPressed: boolean,
): MovementVelocity {
  const horizontal = Number(rightPressed) - Number(leftPressed);
  const vertical = Number(downPressed) - Number(upPressed);

  if (horizontal === 0 && vertical === 0) {
    return { x: 0, y: 0 };
  }

  const length = Math.hypot(horizontal, vertical);

  return {
    x: (horizontal / length) * PLAYER_SPEED,
    y: (vertical / length) * PLAYER_SPEED,
  };
}
