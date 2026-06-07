import Phaser from 'phaser'
import { Fighter, type FighterControls } from '../Fighter'

const ARENA_WIDTH = 960
const ARENA_HEIGHT = 540
const GROUND_Y = 460
const ROUND_SECONDS = 60

export class FightScene extends Phaser.Scene {
  private p1!: Fighter
  private p2!: Fighter
  private p1Bar!: Phaser.GameObjects.Graphics
  private p2Bar!: Phaser.GameObjects.Graphics
  private timerText!: Phaser.GameObjects.Text
  private bannerText!: Phaser.GameObjects.Text
  private timeLeft = ROUND_SECONDS
  private roundOver = false
  private timerEvent?: Phaser.Time.TimerEvent

  constructor() {
    super('fight')
  }

  create() {
    this.cameras.main.setBackgroundColor('#1d1f33')
    this.add.rectangle(ARENA_WIDTH / 2, GROUND_Y + 40, ARENA_WIDTH, 80, 0x2c2f4a)
    this.add.rectangle(ARENA_WIDTH / 2, 0, ARENA_WIDTH, 1, 0x000000, 0)

    const ground = this.physics.add.staticGroup()
    ground.add(
      this.add.rectangle(ARENA_WIDTH / 2, GROUND_Y + 40, ARENA_WIDTH, 80, 0x000000, 0),
    )
    this.physics.world.setBounds(0, 0, ARENA_WIDTH, GROUND_Y + 40)

    const p1Controls: FighterControls = {
      left: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      right: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      jump: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      punch: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.F),
      kick: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.G),
    }
    const p2Controls: FighterControls = {
      left: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
      right: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
      jump: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
      punch: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.J),
      kick: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.K),
    }

    this.p1 = new Fighter(this, ARENA_WIDTH * 0.28, GROUND_Y, 0xff8a5c, p1Controls, 1)
    this.p2 = new Fighter(this, ARENA_WIDTH * 0.72, GROUND_Y, 0x7ad1ff, p2Controls, -1)

    this.physics.add.collider(this.p1.sprite, ground)
    this.physics.add.collider(this.p2.sprite, ground)
    this.physics.add.collider(this.p1.sprite, this.p2.sprite)

    this.physics.add.overlap(this.p1.hitbox, this.p2.sprite)
    this.physics.add.overlap(this.p2.hitbox, this.p1.sprite)

    this.buildHud()
    this.startRound()
  }

  private buildHud() {
    this.add.text(24, 16, 'GATA 1', { fontFamily: 'monospace', fontSize: '20px', color: '#ff8a5c' })
    this.add.text(ARENA_WIDTH - 24, 16, 'GATA 2', {
      fontFamily: 'monospace',
      fontSize: '20px',
      color: '#7ad1ff',
    }).setOrigin(1, 0)

    this.add.rectangle(24, 44, 320, 22, 0x000000, 0.4).setOrigin(0, 0)
    this.add.rectangle(ARENA_WIDTH - 24, 44, 320, 22, 0x000000, 0.4).setOrigin(1, 0)

    this.p1Bar = this.add.graphics()
    this.p2Bar = this.add.graphics()

    this.timerText = this.add
      .text(ARENA_WIDTH / 2, 26, `${ROUND_SECONDS}`, {
        fontFamily: 'monospace',
        fontSize: '32px',
        color: '#ffffff',
      })
      .setOrigin(0.5, 0)

    this.bannerText = this.add
      .text(ARENA_WIDTH / 2, ARENA_HEIGHT / 2, '', {
        fontFamily: 'monospace',
        fontSize: '48px',
        color: '#ffffff',
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(10)

    this.add
      .text(ARENA_WIDTH / 2, ARENA_HEIGHT - 28, 'P1: A/D mover · W saltar · F golpe · G patada     P2: flechas mover · arriba saltar · J golpe · K patada', {
        fontFamily: 'monospace',
        fontSize: '13px',
        color: '#9aa0c0',
      })
      .setOrigin(0.5)
  }

  private startRound() {
    this.roundOver = false
    this.timeLeft = ROUND_SECONDS
    this.timerText.setText(`${this.timeLeft}`)
    this.bannerText.setText('')
    this.p1.reset(ARENA_WIDTH * 0.28, GROUND_Y, 1)
    this.p2.reset(ARENA_WIDTH * 0.72, GROUND_Y, -1)

    this.timerEvent?.remove()
    this.timerEvent = this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => {
        if (this.roundOver) return
        this.timeLeft -= 1
        this.timerText.setText(`${this.timeLeft}`)
        if (this.timeLeft <= 0) {
          this.endRound(this.p1.health === this.p2.health ? null : this.p1.health > this.p2.health ? this.p1 : this.p2)
        }
      },
    })
  }

  private endRound(winner: Fighter | null) {
    if (this.roundOver) return
    this.roundOver = true
    this.timerEvent?.remove()

    if (winner === this.p1) {
      this.p1.declareWinner()
      this.p2.declareLoser()
      this.bannerText.setText('¡GATA 1 GANA!')
    } else if (winner === this.p2) {
      this.p2.declareWinner()
      this.p1.declareLoser()
      this.bannerText.setText('¡GATA 2 GANA!')
    } else {
      this.bannerText.setText('¡EMPATE!')
    }

    this.time.delayedCall(2200, () => {
      this.bannerText.setText((winner ? this.bannerText.text : '¡EMPATE!') + '\n\npresioná ESPACIO para revancha')
      this.input.keyboard!.once('keydown-SPACE', () => this.startRound())
    })
  }

  update() {
    if (this.roundOver) return

    this.p1.update(this.p2)
    this.p2.update(this.p1)

    this.drawHealthBar(this.p1Bar, 24, 44, this.p1.health, 0xff8a5c)
    this.drawHealthBar(this.p2Bar, ARENA_WIDTH - 24 - 320, 44, this.p2.health, 0x7ad1ff)

    if (this.p1.health <= 0 && this.p2.health <= 0) {
      this.endRound(null)
    } else if (this.p1.health <= 0) {
      this.endRound(this.p2)
    } else if (this.p2.health <= 0) {
      this.endRound(this.p1)
    }
  }

  private drawHealthBar(g: Phaser.GameObjects.Graphics, x: number, y: number, health: number, color: number) {
    g.clear()
    const width = 320
    const height = 22
    const pct = Phaser.Math.Clamp(health / 100, 0, 1)
    g.fillStyle(0x000000, 0.5)
    g.fillRect(x, y, width, height)
    g.fillStyle(color, 1)
    g.fillRect(x, y, width * pct, height)
  }
}

export { ARENA_WIDTH, ARENA_HEIGHT }
