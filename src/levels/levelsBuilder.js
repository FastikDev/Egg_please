import { WORLDS_CONFIG } from "../config/worldsConfig.js";

const TILED_SCALE = 0.25;

export default class LevelBuilder {
    constructor(scene) {
        this.scene = scene;
    }

    create(levelKey, worldKey) {
        const worldConfig = WORLDS_CONFIG[worldKey];

        this.map = this.scene.make.tilemap({
            key: levelKey
        });

        const tilesets = worldConfig.tilesets.map(({ name, key }) => 
            this.map.addTilesetImage(name, key)).filter(Boolean);

        this.scene.add.image(
            0,
            0,
            worldConfig.background
        ).setOrigin(0);

        worldConfig.layers.forEach((layer) => {
            const tileLayers = this.map.createLayer(layer, tilesets, 0, 0);

            if (tileLayers) {
                tileLayers.setScale(TILED_SCALE)
                .setRenderOrder('right-down')
            }
        })

        this.createCollisions(this.map);

        return this.map;
    }

    createCollisions(map) {
         this.collisionLayer = map.getObjectLayer('collisions');

        if (!this.collisionLayer) return;

        const layerX = this.collisionLayer.x ?? 0;
        const layerY = this.collisionLayer.y ?? 0;

        this.collisionLayer.objects.forEach((object) => {
            const x = (layerX + object.x) * TILED_SCALE;
            const y = (layerY + object.y) * TILED_SCALE;

            if (object.polygon) {
                this.createPolygon(object, x, y)
                return;
            }

            this.createRectangle(object, x, y);
        });
    }

    createPolygon(object, x, y) {
        const vertices = object.polygon.map((point) => ({
            x: point.x * TILED_SCALE,
            y: point.y * TILED_SCALE
        }));

        const centerX = x + vertices.reduce((sum, point) => sum + point.x, 0) / vertices.length;
        const centerY = y + vertices.reduce((sum, point) => sum + point.y, 0) / vertices.length;

        const localVertices = vertices.map((point) => ({
            x: point.x - (centerX - x),
            y: point.y - (centerY - y)
        }));

        this.scene.matter.add.fromVertices(
            centerX,
            centerY,
            [localVertices],
            {
                isStatic: true,
                label: this.getLabel(object.name)
            }
        );
    }

    createRectangle(object, x, y) {
        this.scene.matter.add.rectangle(
            x + object.width * TILED_SCALE / 2,
            y + object.height * TILED_SCALE / 2,
            object.width * TILED_SCALE,
            object.height * TILED_SCALE,
            {
                isStatic: true,
                isSensor: ['start', 'finish'].includes(object.name),
                label: this.getLabel(object.name)
            }
        );
    }

    getLabel(name) {
        return ['wall', 'finish', 'start'].includes(name)
            ? name
            : 'ground'
    }

    getCollisionLayer() {
        return this.collisionLayer;
    }

    getMap() {
        return this.map;
    }
}
