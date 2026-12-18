import Phaser from '../lib/phaser.js';
import { SCENE_KEYS } from '../common/scene-keys.js';
import { SOUNDS_KEYS, ASSETS_KEYS, ATLAS_KEYS } from '../common/assets.js';
import { MasterVolume } from '../features/gameUi/MasterVolume.js';
import { revealEggTransmition } from '../utils/effects.js';
import { addButtonEffect } from '../utils/buttonAnimation.js';
import { setupAdaptiveCamera } from '../utils/adapriveCamera.js';
import { lightVibration } from '../utils/haptic.js';
import { getSettings } from '../utils/gameSettings.js';

export class MainScene extends Phaser.Scene {
    constructor () {
        super({
            key: SCENE_KEYS.MAIN_SCENE
        })
    }

    init(data) {
    this.showEggTransition = data?.eggTransition ?? false;
  }

    create () {
        this.menuMusic = this.sound.add(SOUNDS_KEYS.MENU, {
            loop: true,
            volume: 0.4 * getSettings().musicVolume
        });

        this.menuMusic.play();

        setupAdaptiveCamera(this);

        const { width, height } = this.scale;

        const designHeight = 900;
        const designWidth = designHeight * (width / height);

        const centerX = designWidth / 2;
        const centerY = designHeight / 2;

        this.masterVolume = new MasterVolume(
            this,
            designWidth - 70,
            70,
            getSettings(),
            ATLAS_KEYS.SETTING,
            SOUNDS_KEYS.BUTTON
        )

        this.add.image(centerX, centerY, ASSETS_KEYS.MAINBACROUND)
        .setDisplaySize(designWidth, designHeight);

        const playBtn = this.add.image(centerX + 50, designHeight / 2, ATLAS_KEYS.MENU, 'btn_container').setDepth(1).setScale(0.5).setVisible(false).setInteractive();
  
        const playText = this.add.text(
            centerX + 50,
            designHeight / 2,
            'PLAY',
            {
                fontFamily: 'Arial',
                fontSize: '64px',
                color: '#fff',
                fontStyle: 'bold',
                align: 'center'
            }
        ).setOrigin(0.5).setDepth(2).setVisible(false);

        addButtonEffect(this, playBtn, {
            text: playText,
            pressedFontSize: 56,
            soundKey: SOUNDS_KEYS.BUTTON
        })

        const settinBtn = this.add.image(centerX + 50, designHeight / 2 + playBtn.displayHeight + 20, ATLAS_KEYS.MENU, 'btn_container').setDepth(1).setScale(0.5).setVisible(false).setInteractive();

        const settingText = this.add.text(
            settinBtn.x,
            settinBtn.y,
            'SETTINGS',
            {
                fontFamily: 'Arial',
                fontSize: '64px',
                color: '#fff',
                fontStyle: 'bold',
                align: 'center'
            }
        ).setOrigin(0.5).setDepth(2).setVisible(false);

        addButtonEffect(this, settinBtn, {
            text: settingText,
            pressedFontSize: 56,
            soundKey: SOUNDS_KEYS.BUTTON
        })


        const openMenu = this.add.zone(300, 540, 330, 150,)
          .setRotation(Phaser.Math.DegToRad(8))
          .setInteractive({ useHandCursor: true });

        openMenu.on('pointerdown', () => {
            playBtn.setVisible(true);
            playText.setVisible(true);
            settinBtn.setVisible(true);
            settingText.setVisible(true);
            shine.setVisible(false);
        });

        settinBtn.on('pointerdown', () => {
            lightVibration();
                                                                  
            this.cameras.main.filters.internal.addBlur(0, 2, 2, 1);
            this.scene.pause();
            this.scene.launch(SCENE_KEYS.SETTING)
        })

        if(!this.textures.exists('menuShine')) {
            
       const shineTexture = this.textures.createCanvas('menuShine', 230, 150);
const ctx = shineTexture.getContext();

const gradient = ctx.createLinearGradient(0, 0, 230, 0);

gradient.addColorStop(0, 'rgba(255,255,255,0.05)');
gradient.addColorStop(0.3, 'rgba(255,255,255,0.12)');
gradient.addColorStop(0.5, 'rgba(255,255,255,0.2)');
gradient.addColorStop(0.7, 'rgba(255,255,255,0.12)');
gradient.addColorStop(1, 'rgba(255,255,255,0.05)');

ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 230, 150);

shineTexture.refresh();
        }

const shineMask = this.make.graphics({ add: false });

shineMask.fillStyle(0xffffff);
shineMask.fillRect(-115, -75, 230, 150);
shineMask.setPosition(openMenu.x, openMenu.y);
shineMask.setRotation(openMenu.rotation);

const shine = this.add.image(
    openMenu.x,
    openMenu.y,
    'menuShine'
)
    .setRotation(Phaser.Math.DegToRad(6))
    .setDepth(5)
    .setAlpha(0);

this.tweens.add({
    targets: shine,
    alpha: { from: 0, to: 1 },
    duration: 1200,
    yoyo: true,
    repeat: -1,
    repeatDelay: 1800,
    ease: 'Sine.easeInOut'
});

        playBtn.on('pointerdown', () => {
            lightVibration();
            this.time.delayedCall(100, () => {
                this.menuMusic.stop();
            this.scene.start(SCENE_KEYS.GAME_SCENE, {
                eggTransition: true,
                levelKey: 'level1'
            })
            })
        })

        if (this.showEggTransition) {
              revealEggTransmition(this);
            }
    }
}