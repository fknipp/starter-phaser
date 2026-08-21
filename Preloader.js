class Preloader extends Phaser.Scene {
    constructor() {
        super('Preloader');
    }

    init() {
        const cx = this.scale.width / 2;
        const cy = this.scale.height / 2;
        this.add.rectangle(cx, cy, 468, 32).setStrokeStyle(1, 0xffffff);
        const bar = this.add.rectangle(cx - 230, cy, 4, 28, 0xffffff);
        this.load.on('progress', (progress) => {
            bar.width = 4 + (460 * progress);
        });
    }

    preload() {
        this.load.setCORS('anonymous');
        this.load.setPath('');

        // Load assets here
    }

    create() {
        this.scene.start('MainMenu');
    }
}
