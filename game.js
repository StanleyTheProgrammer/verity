// Game Config

const config = {
    type: Phaser.AUTO,
    width: 1024,
    height: 640,
    parent: 'game-container',
    backgroundColor: '#2d2d44',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

// vars

let background;
let healthIcon;
let healthText;
let healthValue = 100;
const HEALTH_MAX = 100;

// load those stupid fuc

function preload() {
    this.load.image('bg', 'src/bg/somebody.png');
    this.load.image('health-icon', 'src/images/health.png');
}

// create?

function create() {
    // background
  
    background = this.add.image(0, 0, 'bg').setOrigin(0, 0);
    const scaleX = this.scale.width / background.width;
    const scaleY = this.scale.height / background.height;
    const scale = Math.max(scaleX, scaleY);
    background.setScale(scale);
    background.setPosition(
        (this.scale.width - background.displayWidth) / 2,
        (this.scale.height - background.displayHeight) / 2
    );

    // initalise health icon
    healthIcon = this.add.image(40, 40, 'health-icon').setOrigin(0, 0);
    healthIcon.setDisplaySize(48, 48);
    healthIcon.setScrollFactor(0);

    // initalise health text
    healthText = this.add.text(100, 48, `${healthValue} / ${HEALTH_MAX}`, {
        fontFamily: 'Arial, sans-serif',
        fontSize: '28px',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
    }).setOrigin(0, 0.5);
    healthText.setScrollFactor(0);

    // health bar (visual)
    this.add.rectangle(100, 80, 200, 16, 0x333333).setOrigin(0, 0.5).setScrollFactor(0);
    const healthBar = this.add.rectangle(100, 80, 200, 16, 0x44cc44).setOrigin(0, 0.5).setScrollFactor(0);
    healthBar.setData('type', 'healthBar');

    // bar for updates
    this.healthBar = healthBar;
}

// why update

function update(time, delta) {
    // Update health bar width based on healthValue
    if (this.healthBar) {
        const ratio = Phaser.Math.Clamp(healthValue / HEALTH_MAX, 0, 1);
        this.healthBar.width = 200 * ratio;

        // Change color based on health
        if (ratio > 0.6) {
            this.healthBar.fillColor = 0x44cc44;
        } else if (ratio > 0.3) {
            this.healthBar.fillColor = 0xffaa00;
        } else {
            this.healthBar.fillColor = 0xff3333;
        }
    }

    // Update text
    if (healthText) {
        healthText.setText(`${healthValue} / ${HEALTH_MAX}`);
    }
}

new Phaser.Game(config); // boot
