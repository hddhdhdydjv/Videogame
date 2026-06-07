import './style.css'
import Phaser from 'phaser'
import { FightScene, ARENA_WIDTH, ARENA_HEIGHT } from './scenes/FightScene'

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'app',
  width: ARENA_WIDTH,
  height: ARENA_HEIGHT,
  backgroundColor: '#1d1f33',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 1500 },
      debug: false,
    },
  },
  scene: [FightScene],
})
