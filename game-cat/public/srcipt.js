var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#f08e0d',
    parent: 'content',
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

var game = new Phaser.Game(config);

let monSprite;
let keyA;
let sonic;
let cursors;

function preload() {
    this.load.spritesheet('spriteSonic', './assets/sonicsprites.png', { frameWidth: 48, frameHeight: 48 });
    this.load.image('smiley', './assets/smiley.png');
}

function create() {
     monSprite = this.physics.add.sprite(400, 300, 'smiley');
    monSprite.setOrigin(0.5);
    monSprite.setInteractive();
    monSprite.setVelocityX(40);
    monSprite.on('pointerdown', monClic, this);

    keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);

     sonic = this.physics.add.sprite(400, 400, 'spriteSonic');
    sonic.setOrigin(0.5);

    this.anims.create({
        key: 'marche',
        frames: this.anims.generateFrameNumbers('spriteSonic', { start: 0, end: 5 }),
        frameRate: 10,
        repeat: -1
    });

    cursors = this.input.keyboard.createCursorKeys();
}

function monClic() {
    alert("Cela fonctionne ! :-)");
}

function update() {
     if (cursors.left.isDown) {
        sonic.setFlipX(true);
        sonic.play('marche', true);
        sonic.x -= 3;
    }
    else if (cursors.right.isDown) {
        sonic.setFlipX(false);
        sonic.play('marche', true);
        sonic.x += 3;
    }
    else {
        sonic.anims.stop();
    }

     if (keyA.isDown) {
        monSprite.angle += 5;
    }
}
