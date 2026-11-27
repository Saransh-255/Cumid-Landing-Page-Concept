import * as THREE from 'three';
import {
  createCoverTexture,
  createInsideCoverTexture,
  createWritablePaperTexture,
} from '../utils/textureGenerator';

export const NOTEPAD_DIMENSIONS = {
  padW: 3.5,
  padH: 3.5,
  padD: 0.30,
  coverThickness: 0.04,
  holeYOffset: 3.5 / 2 - 0.19,
};

/**
 * Builds a single 3D top-bound spiral notepad model.
 */
export function buildNotepadMesh(data, index, spacing, sharedTextures) {
  const { padW, padH, padD, coverThickness, holeYOffset } = NOTEPAD_DIMENSIONS;
  const { paperEdgeTex, bumpTex } = sharedTextures;

  const notepadRoot = new THREE.Group();
  notepadRoot.position.x = index * spacing;
  notepadRoot.userData = {
    index,
    data,
    targetCoverAngle: 0,
    currentCoverAngle: 0,
  };

  const coverFrontTex = createCoverTexture(data.coverImage, data.baseColor);
  const coverInsideTex = createInsideCoverTexture(data);
  const writablePaper = createWritablePaperTexture();
  notepadRoot.userData.writablePaper = writablePaper;

  // 1. Paper Block (Stacked Sheets)
  const paperGeo = new THREE.BoxGeometry(padW * 0.98, padH * 0.98, padD);
  const paperEdgeMat = new THREE.MeshStandardMaterial({
    map: paperEdgeTex,
    roughness: 0.2,
    metalness: 0.0,
    color: new THREE.Color('#ffffff'),
    emissive: new THREE.Color('#ffffff'),
    emissiveMap: paperEdgeTex,
    emissiveIntensity: 0.2,
  });

  // Pure flat matte paper rendering: MeshBasicMaterial eliminates all specular glare
  const paperTopMat = new THREE.MeshBasicMaterial({
    map: writablePaper.texture,
  });

  const paperMaterials = [
    paperEdgeMat, // Right
    paperEdgeMat, // Left
    paperEdgeMat, // Top
    paperEdgeMat, // Bottom
    paperTopMat,  // Front facing writable sheet
    paperTopMat,  // Back page
  ];

  const paperMesh = new THREE.Mesh(paperGeo, paperMaterials);
  paperMesh.position.set(0.04, -0.03, 0);
  paperMesh.castShadow = true;
  paperMesh.receiveShadow = false;
  notepadRoot.add(paperMesh);
  notepadRoot.userData.paperMesh = paperMesh;

  // 2. Back Cover
  const backCoverGeo = new THREE.BoxGeometry(padW, padH, coverThickness);
  const backCoverMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(data.baseColor),
    roughness: 0.5,
    metalness: 0.1,
    bumpMap: bumpTex,
    bumpScale: 0.015,
  });
  const backCoverMesh = new THREE.Mesh(backCoverGeo, backCoverMat);
  backCoverMesh.position.set(0, 0, -padD / 2 - coverThickness / 2);
  backCoverMesh.castShadow = true;
  backCoverMesh.receiveShadow = true;
  notepadRoot.add(backCoverMesh);

  // 3. Front Cover Hinge (Pivoting around top hole axis)
  const frontCoverHinge = new THREE.Group();
  frontCoverHinge.position.set(0, holeYOffset, padD / 2 + 0.01);

  const frontCoverGeo = new THREE.BoxGeometry(padW, padH, coverThickness);
  const coverFrontMat = new THREE.MeshStandardMaterial({
    map: coverFrontTex,
    roughness: 0.42,
    metalness: 0.15,
    bumpMap: bumpTex,
    bumpScale: 0.012,
  });

  const coverBackMat = new THREE.MeshStandardMaterial({
    map: coverInsideTex,
    roughness: 0.6,
    metalness: 0.05,
    bumpMap: bumpTex,
    bumpScale: 0.01,
  });

  const coverEdgeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(data.baseColor),
    roughness: 0.5,
  });

  const frontMaterials = [
    coverEdgeMat, // +X: Right edge
    coverEdgeMat, // -X: Left edge
    coverEdgeMat, // +Y: Top edge
    coverEdgeMat, // -Y: Bottom edge
    coverFrontMat, // +Z: Front outer artwork
    coverBackMat,  // -Z: Inside Ex Libris bookplate
  ];

  const frontCoverMesh = new THREE.Mesh(frontCoverGeo, frontMaterials);
  frontCoverMesh.position.set(0, -holeYOffset, coverThickness / 2);
  frontCoverMesh.castShadow = true;
  frontCoverMesh.receiveShadow = true;
  frontCoverHinge.add(frontCoverMesh);

  notepadRoot.add(frontCoverHinge);
  notepadRoot.userData.frontCoverHinge = frontCoverHinge;

  // 4. 11 Spiral Wire Rings
  const ringCount = 11;
  const marginX = padW * 0.13;
  const availableWidth = padW - marginX * 2;
  const ringSpacing = availableWidth / (ringCount - 1);
  const startX = -padW / 2 + marginX;

  const ringMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(data.wireColor),
    roughness: 0.32,
    metalness: 0.85,
  });

  for (let r = 0; r < ringCount; r++) {
    const ringGeo = new THREE.TorusGeometry(0.20, 0.022, 12, 32);
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(startX + r * ringSpacing, holeYOffset + 0.02, 0);
    ringMesh.rotation.y = Math.PI / 2;
    ringMesh.rotation.x = 0.08;
    ringMesh.castShadow = true;
    notepadRoot.add(ringMesh);
  }

  return notepadRoot;
}
