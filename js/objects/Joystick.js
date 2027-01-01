class Joystick {
  constructor(scene, x, y, radius) {
    this.scene = scene;
    this.cx = x;
    this.cy = y;
    this.r = radius;
    this.vec = { x: 0, y: 0 };
    this.pointerId = null;

    this.base = scene.add.circle(x, y, radius, 0xffffff, 0.15)
      .setStrokeStyle(3, 0xffffff, 0.35)
      .setScrollFactor(0).setDepth(200);
    this.thumb = scene.add.circle(x, y, radius * 0.45, 0xffffff, 0.45)
      .setScrollFactor(0).setDepth(201);

    scene.input.on('pointerdown', (p) => {
      if (this.pointerId === null && p.x < GAME.WIDTH * 0.5 && p.y > GAME.HEIGHT * 0.35) {
        this.pointerId = p.id;
        this.moveTo(p.x, p.y);
      }
    });
    scene.input.on('pointermove', (p) => {
      if (p.id === this.pointerId) this.moveTo(p.x, p.y);
    });
    scene.input.on('pointerup', (p) => {
      if (p.id === this.pointerId) this.release();
    });
    scene.input.on('pointerupoutside', (p) => {
      if (p.id === this.pointerId) this.release();
    });
  }

  moveTo(px, py) {
    let dx = px - this.cx;
    let dy = py - this.cy;
    const dist = Math.hypot(dx, dy);
    if (dist > this.r) {
      dx = (dx / dist) * this.r;
      dy = (dy / dist) * this.r;
    }
    this.thumb.setPosition(this.cx + dx, this.cy + dy);
    this.vec.x = dx / this.r;
    this.vec.y = dy / this.r;
  }

  release() {
    this.pointerId = null;
    this.vec.x = 0;
    this.vec.y = 0;
    this.thumb.setPosition(this.cx, this.cy);
  }
}
