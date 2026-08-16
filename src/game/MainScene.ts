import Phaser from "phaser";

import {
  FIELD_TEXTURE_KEY,
  PLAYER_DISPLAY_SIZE,
  SPRITE_FRAME_SIZE,
  WALK_TEXTURE_KEY,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from "./constants";
import { getMovementVelocity } from "./movement";

export class MainScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private leftKey!: Phaser.Input.Keyboard.Key;
  private rightKey!: Phaser.Input.Keyboard.Key;
  private upKey!: Phaser.Input.Keyboard.Key;
  private downKey!: Phaser.Input.Keyboard.Key;

  constructor() {
    super("main");
  }

  preload(): void {
    this.load.image(FIELD_TEXTURE_KEY, "/assets/dirt-tile.png");
    this.load.spritesheet(
      WALK_TEXTURE_KEY,
      "/assets/squirrel-walk-left-32-clean.png",
      {
        frameWidth: SPRITE_FRAME_SIZE,
        frameHeight: SPRITE_FRAME_SIZE,
      },
    );
  }

  create(): void {
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    this.createField();

    this.anims.create({
      key: "walk-horizontal",
      frames: [
        { key: WALK_TEXTURE_KEY, frame: 0 },
        { key: WALK_TEXTURE_KEY, frame: 1 },
      ],
      frameRate: 5,
      repeat: -1,
    });

    this.player = this.physics.add.sprite(
      WORLD_WIDTH / 2,
      WORLD_HEIGHT / 2,
      WALK_TEXTURE_KEY,
      0,
    );
    this.player.setDisplaySize(PLAYER_DISPLAY_SIZE, PLAYER_DISPLAY_SIZE);
    this.player.setCollideWorldBounds(true);
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    body.setSize(12, 18).setOffset(10, 11);

    this.leftKey = this.input.keyboard!.addKey(
      Phaser.Input.Keyboard.KeyCodes.LEFT,
    );
    this.rightKey = this.input.keyboard!.addKey(
      Phaser.Input.Keyboard.KeyCodes.RIGHT,
    );
    this.upKey = this.input.keyboard!.addKey(
      Phaser.Input.Keyboard.KeyCodes.UP,
    );
    this.downKey = this.input.keyboard!.addKey(
      Phaser.Input.Keyboard.KeyCodes.DOWN,
    );

    this.cameras.main.setZoom(2);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
  }

  update(): void {
    const velocity = getMovementVelocity(
      this.leftKey.isDown,
      this.rightKey.isDown,
      this.upKey.isDown,
      this.downKey.isDown,
    );
    this.player.setVelocity(velocity.x, velocity.y);

    if (velocity.x < 0) {
      this.player.setFlipX(false);
    } else if (velocity.x > 0) {
      this.player.setFlipX(true);
    }

    if (velocity.x !== 0 || velocity.y !== 0) {
      this.player.play("walk-horizontal", true);
      return;
    }

    this.player.stop();
    this.player.setFrame(0);
  }

  private createField(): void {
    this.textures
      .get(FIELD_TEXTURE_KEY)
      .setFilter(Phaser.Textures.FilterMode.NEAREST);
    this.add
      .tileSprite(
        WORLD_WIDTH / 2,
        WORLD_HEIGHT / 2,
        WORLD_WIDTH,
        WORLD_HEIGHT,
        FIELD_TEXTURE_KEY,
      )
      .setTileScale(1);
  }
}
