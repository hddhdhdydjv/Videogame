import Phaser from 'phaser'

export type FighterState = 'idle' | 'walk' | 'jump' | 'punch' | 'kick' | 'hurt' | 'win' | 'lose'

export interface FighterControls {
  left: Phaser.Input.Keyboard.Key
  right: Phaser.Input.Keyboard.Key
  jump: Phaser.Input.Keyboard.Key
  punch: Phaser.Input.Keyboard.Key
  kick: Phaser.Input.Keyboard.Key
}

const MOVE_SPEED = 220
const JUMP_VELOCITY = -520
const PUNCH_DURATION = 220
const KICK_DURATION = 320
const HURT_DURATION = 260
const PUNCH_DAMAGE = 6
const KICK_DAMAGE = 10
const MAX_HEALTH = 100

export class Fighter {
  scene: Phaser.Scene
  sprite: Phaser.Physics.Arcade.Sprite
  hitbox: Phaser.GameObjects.Zone & { body: Phaser.Physics.Arcade.Body }
  controls: FighterControls
  facing: 1 | -1
  health = MAX_HEALTH
  state: FighterState = 'idle'
  private actionLockedUntil = 0
  private hasHitThisAction = false

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    color: number,
    controls: FighterControls,
    facing: 1 | -1,
  ) {
    this.scene = scene
    this.controls = controls
    this.facing = facing

    const texKey = `fighter-${color.toString(16)}`
    if (!scene.textures.exists(texKey)) {
      const g = scene.add.graphics()
      g.fillStyle(color, 1)
      g.fillRoundedRect(0, 0, 64, 96, 10)
      g.fillStyle(0x000000, 0.25)
      g.fillRoundedRect(0, 70, 64, 26, 10)
      g.generateTexture(texKey, 64, 96)
      g.destroy()
    }

    this.sprite = scene.physics.add.sprite(x, y, texKey)
    this.sprite.setCollideWorldBounds(true)
    this.sprite.setBounce(0)
    this.sprite.setSize(56, 96)
    this.sprite.setFlipX(facing === -1)
    this.sprite.setData('owner', this)

    this.hitbox = scene.add.zone(x, y, 40, 40) as Phaser.GameObjects.Zone & {
      body: Phaser.Physics.Arcade.Body
    }
    scene.physics.add.existing(this.hitbox)
    this.hitbox.body.setAllowGravity(false)
    this.hitbox.body.enable = false
    this.hitbox.setData('owner', this)
  }

  get isBusy(): boolean {
    return this.scene.time.now < this.actionLockedUntil
  }

  takeDamage(amount: number) {
    if (this.state === 'lose') return
    this.health = Math.max(0, this.health - amount)
    this.enterState('hurt', HURT_DURATION)
    this.sprite.setTint(0xff6666)
    this.scene.time.delayedCall(HURT_DURATION, () => this.sprite.clearTint())
  }

  declareWinner() {
    this.enterState('win', 999999)
    this.sprite.setVelocity(0, 0)
  }

  declareLoser() {
    this.enterState('lose', 999999)
    this.sprite.setVelocity(0, 0)
    this.sprite.setAngle(this.facing === 1 ? -90 : 90)
  }

  reset(x: number, y: number, facing: 1 | -1) {
    this.health = MAX_HEALTH
    this.state = 'idle'
    this.actionLockedUntil = 0
    this.hasHitThisAction = false
    this.facing = facing
    this.sprite.clearTint()
    this.sprite.setAngle(0)
    this.sprite.setPosition(x, y)
    this.sprite.setVelocity(0, 0)
    this.sprite.setFlipX(facing === -1)
  }

  update(opponent: Fighter) {
    if (this.state === 'win' || this.state === 'lose') {
      this.syncHitbox()
      return
    }

    if (this.isBusy) {
      if (this.state === 'punch' || this.state === 'kick') {
        this.applyAttackHit(opponent)
      }
      this.syncHitbox()
      return
    }

    if (this.state === 'hurt') {
      this.state = 'idle'
    }

    const onGround = this.sprite.body!.blocked.down || this.sprite.body!.touching.down

    if (Phaser.Input.Keyboard.JustDown(this.controls.punch)) {
      this.startAttack('punch', PUNCH_DURATION)
    } else if (Phaser.Input.Keyboard.JustDown(this.controls.kick)) {
      this.startAttack('kick', KICK_DURATION)
    } else if (Phaser.Input.Keyboard.JustDown(this.controls.jump) && onGround) {
      this.sprite.setVelocityY(JUMP_VELOCITY)
      this.state = 'jump'
    } else {
      let vx = 0
      if (this.controls.left.isDown) vx -= MOVE_SPEED
      if (this.controls.right.isDown) vx += MOVE_SPEED
      this.sprite.setVelocityX(vx)

      if (!onGround) {
        this.state = 'jump'
      } else if (vx !== 0) {
        this.state = 'walk'
      } else {
        this.state = 'idle'
      }
    }

    if (onGround && this.state === 'jump' && this.sprite.body!.velocity.y === 0) {
      this.state = 'idle'
    }

    this.faceOpponent(opponent)
    this.syncHitbox()
  }

  private startAttack(type: 'punch' | 'kick', duration: number) {
    this.sprite.setVelocityX(0)
    this.hasHitThisAction = false
    this.enterState(type, duration)
  }

  private applyAttackHit(opponent: Fighter) {
    if (this.hasHitThisAction) return
    if (opponent.state === 'lose') return

    const reach = this.state === 'kick' ? 78 : 60
    const dx = (opponent.sprite.x - this.sprite.x) * this.facing
    const dy = Math.abs(opponent.sprite.y - this.sprite.y)

    if (dx > 0 && dx < reach && dy < 70) {
      this.hasHitThisAction = true
      const damage = this.state === 'kick' ? KICK_DAMAGE : PUNCH_DAMAGE
      opponent.takeDamage(damage)
      this.scene.events.emit('hit', { attacker: this, defender: opponent, damage })
    }
  }

  private faceOpponent(opponent: Fighter) {
    if (this.state === 'punch' || this.state === 'kick') return
    this.facing = opponent.sprite.x >= this.sprite.x ? 1 : -1
    this.sprite.setFlipX(this.facing === -1)
  }

  private syncHitbox() {
    const offset = this.facing === 1 ? 50 : -50
    this.hitbox.setPosition(this.sprite.x + offset, this.sprite.y)
    this.hitbox.body.enable = this.state === 'punch' || this.state === 'kick'
  }

  private enterState(state: FighterState, duration: number) {
    this.state = state
    this.actionLockedUntil = this.scene.time.now + duration
  }
}
