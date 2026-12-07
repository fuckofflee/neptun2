import * as THREE from 'three';
import { CONFIG } from './config.js';

export function createGallery() {
  const group = new THREE.Group();
  const w = CONFIG.CUBE_WIDTH / 2, h = CONFIG.CUBE_HEIGHT / 2, d = CONFIG.CUBE_DEPTH / 2;

  const positions = [
    [-w,  h,  d], [ w,  h,  d], [ w, -h,  d], [-w, -h,  d],
    [-w,  h, -d], [ w,  h, -d], [ w, -h, -d], [-w, -h, -d]
  ];

  const planeW = CONFIG.IMAGE_PIXEL_WIDTH * CONFIG.PIXEL_TO_WORLD;
  const planeH = CONFIG.IMAGE_PIXEL_HEIGHT * CONFIG.PIXEL_TO_WORLD;
  const planeAspect = planeW / planeH;
  const planeGeo = new THREE.PlaneGeometry(planeW, planeH);

  const lineMaterial = new THREE.MeshBasicMaterial({
    color: CONFIG.LINE_COLOR, transparent: true, opacity: CONFIG.LINE_OPACITY
  });
  const textureLoader = new THREE.TextureLoader();

  positions.forEach((pos, i) => {
    // thumb.webp is a 1024px copy of the cover: gallery textures stay small in graphics memory
    const texture = textureLoader.load(`${CONFIG.IMAGES_PATH}project${i + 1}/thumb.webp`, (tex) => {
      const imageAspect = tex.image.width / tex.image.height;
      tex.center.set(0.5, 0.5);
      if (imageAspect > planeAspect) tex.repeat.set(planeAspect / imageAspect, 1);
      else tex.repeat.set(1, imageAspect / planeAspect);
    });
    texture.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide, transparent: true, opacity: 1 });
    const image = new THREE.Mesh(planeGeo, material);
    image.position.set(pos[0], pos[1], pos[2]);
    image.lookAt(new THREE.Vector3(pos[0] * 2, pos[1] * 2, pos[2] * 2));
    image.scale.set(0, 0, 0);
    image.userData.isGalleryImage = true;
    image.userData.projectIndex = i;
    group.add(image);

    if (CONFIG.SHOW_LINES) {
      const target = new THREE.Vector3(pos[0], pos[1], pos[2]);
      const direction = target.clone().normalize();
      const startDist = CONFIG.LINE_START_OFFSET;
      const endDist = target.length() - CONFIG.LINE_END_OFFSET;

      if (endDist > startDist) {
        const lineLength = endDist - startDist;
        const lineGeo = new THREE.CylinderGeometry(CONFIG.LINE_THICKNESS, CONFIG.LINE_THICKNESS, lineLength, 8);
        const line = new THREE.Mesh(lineGeo, lineMaterial);
        line.position.copy(direction.multiplyScalar(startDist + lineLength / 2));
        line.lookAt(target);
        line.rotateX(Math.PI / 2);
        line.scale.set(0, 0, 0);
        group.add(line);
      }
    }
  });

  return group;
}
