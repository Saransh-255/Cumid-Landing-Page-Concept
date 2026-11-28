import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import * as THREE from 'three';
import { NOTEPADS } from '../data/notepads';
import { createPaperEdgeTexture, createBumpTexture } from '../utils/textureGenerator';
import { setupScene, calculateCameraZ, calculateVisibleWorldWidth } from '../three/setupScene';
import {
  buildNotepadMesh,
  createSharedGeometries,
  disposeSharedGeometries,
  disposeSharedTextures,
  disposeNotepadMesh,
} from '../three/notepadFactory';
import { PEN_05MM_STROKE_WIDTH, PEN_COLORS } from '../constants/pen';
import PenToolbar from './PenToolbar';
import ViewerControls from './ViewerControls';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SPACING = 6.2;

const Notepad3DViewer = memo(function Notepad3DViewer({
  activeIndex,
  onSelectIndex,
  isOpenCover,
  onToggleCover,
  autoRotate,
  onToggleAutoRotate,
  isWritingMode: controlledIsWritingMode,
  onToggleWritingMode: controlledOnToggleWritingMode,
}) {
  const containerRef = useRef(null);
  const notepadMeshesRef = useRef([]);

  // Writing state
  const [internalWritingMode, setInternalWritingMode] = useState(false);
  const isWritingMode =
    controlledIsWritingMode !== undefined ? controlledIsWritingMode : internalWritingMode;
  const isWritingModeRef = useRef(isWritingMode);
  isWritingModeRef.current = isWritingMode;

  const [penColor, setPenColor] = useState(PEN_COLORS[0].hex);
  const penColorRef = useRef(penColor);
  penColorRef.current = penColor;

  const [isEraser, setIsEraser] = useState(false);
  const isEraserRef = useRef(isEraser);
  isEraserRef.current = isEraser;

  // Interaction refs
  const isDraggingRef = useRef(false);
  const isWritingOnPaperRef = useRef(false);
  const lastDrawPointRef = useRef(null);
  const previousPointerPosRef = useRef({ x: 0, y: 0 });
  const manualRotationRef = useRef({ x: 0.08, y: 0.0 });
  const targetRotationRef = useRef({ x: 0.08, y: 0.0 });
  const scrollAccumulatorRef = useRef(0);
  const isOpenCoverRef = useRef(isOpenCover);
  isOpenCoverRef.current = isOpenCover;
  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;
  const touchStartRef = useRef({ x: 0, y: 0, time: 0 });

  // Cached layout metrics to avoid DOM layout thrashing (clientWidth/clientHeight) in the 60/120fps render loop
  const layoutMetricsRef = useRef({
    targetCameraZ: 8.0,
    visibleWorldWidth: 8.0,
    isLargeScreen: typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  });

  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 1024
  );

  const controlsXPercent = activeIndex === 0 && isDesktop ? 67 : 50;

  const toggleWritingMode = useCallback((nextVal) => {
    const val = typeof nextVal === 'boolean' ? nextVal : !isWritingMode;
    if (controlledOnToggleWritingMode) {
      controlledOnToggleWritingMode(val);
    } else {
      setInternalWritingMode(val);
      if (val && !isOpenCoverRef.current) onToggleCover();
    }

    targetRotationRef.current = val ? { x: 0.0, y: 0.0 } : { x: 0.08, y: 0.0 };
  }, [controlledOnToggleWritingMode, isWritingMode, onToggleCover]);

  // Always ensure writing mode and drawing are deactivated when notepad is closed
  useEffect(() => {
    if (!isOpenCover) {
      setInternalWritingMode(false);
      isWritingOnPaperRef.current = false;
      lastDrawPointRef.current = null;
    }
  }, [isOpenCover]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Callback on container resize to cache projection and responsive metrics
    const handleSceneResize = (metrics) => {
      layoutMetricsRef.current = {
        targetCameraZ: metrics.targetCameraZ,
        visibleWorldWidth: metrics.visibleWorldWidth,
        isLargeScreen: metrics.isDesktop,
      };
      setIsDesktop(metrics.isDesktop);
    };

    // 1. Setup Three.js scene, camera, lights, renderer
    const { scene, camera, renderer, notepadsGroup, dispose } = setupScene(
      container,
      handleSceneResize
    );

    // Initial calculation for immediate frame accuracy
    const initialW = container.clientWidth || window.innerWidth;
    const initialH = container.clientHeight || window.innerHeight;
    const initialAspect = initialW / Math.max(initialH, 1);
    const initialZ = calculateCameraZ(initialAspect);
    layoutMetricsRef.current = {
      targetCameraZ: initialZ,
      visibleWorldWidth: calculateVisibleWorldWidth(camera.fov, initialZ, initialAspect),
      isLargeScreen: initialW >= 1024,
    };

    // 2. Shared textures & shared geometries (reused across all notepads for minimal allocations)
    const sharedTextures = {
      paperEdgeTex: createPaperEdgeTexture(),
      bumpTex: createBumpTexture(),
    };
    const sharedGeometries = createSharedGeometries();

    // 3. Build 3D Notepad Models
    const notepadMeshes = NOTEPADS.map((data, index) => {
      const mesh = buildNotepadMesh(data, index, SPACING, sharedTextures, sharedGeometries);
      notepadsGroup.add(mesh);
      return mesh;
    });
    notepadMeshesRef.current = notepadMeshes;

    // 4. Raycasting helper for writable surface
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const getRaycastHit = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);

      const activeMesh = notepadMeshesRef.current[activeIndexRef.current];
      const paperMesh = activeMesh?.userData?.paperMesh;
      if (!paperMesh) return null;

      const hits = raycaster.intersectObject(paperMesh);
      const frontHit = hits.find(
        (h) => h.faceIndex === 8 || h.faceIndex === 9 || (h.face && h.face.normal.z > 0.5)
      );
      if (!frontHit || !frontHit.uv) return null;

      return {
        hit: frontHit,
        writablePaper: activeMesh.userData.writablePaper,
        canvasX: frontHit.uv.x * 1024,
        canvasY: (1 - frontHit.uv.y) * 1024,
      };
    };

    // 5. Interaction Handlers
    const handlePointerDown = (e) => {
      // ONLY allow drawing if "Pen Active" is explicitly enabled and cover is open
      if (isWritingModeRef.current && isOpenCoverRef.current) {
        const paperHit = getRaycastHit(e);
        if (paperHit) {
          e.preventDefault();
          isWritingOnPaperRef.current = true;
          isDraggingRef.current = false;
          lastDrawPointRef.current = { x: paperHit.canvasX, y: paperHit.canvasY };

          if (isEraserRef.current) {
            paperHit.writablePaper.eraseSegment(
              paperHit.canvasX,
              paperHit.canvasY,
              paperHit.canvasX,
              paperHit.canvasY,
              32
            );
          } else {
            paperHit.writablePaper.drawDot(
              paperHit.canvasX,
              paperHit.canvasY,
              penColorRef.current,
              PEN_05MM_STROKE_WIDTH
            );
          }
          return;
        }
      }

      // If Pen Active is NOT enabled, dragging orbits/interacts with the 3D model
      isDraggingRef.current = true;
      isWritingOnPaperRef.current = false;
      previousPointerPosRef.current = { x: e.clientX, y: e.clientY };
      touchStartRef.current = { x: e.clientX, y: e.clientY, time: Date.now() };
    };

    let lastCursorCheck = 0;
    const handlePointerMove = (e) => {
      if (isWritingOnPaperRef.current) {
        e.preventDefault();
        const paperHit = getRaycastHit(e);
        if (paperHit && lastDrawPointRef.current) {
          const p0 = lastDrawPointRef.current;
          if (isEraserRef.current) {
            paperHit.writablePaper.eraseSegment(p0.x, p0.y, paperHit.canvasX, paperHit.canvasY, 32);
          } else {
            paperHit.writablePaper.drawSegment(
              p0.x,
              p0.y,
              paperHit.canvasX,
              paperHit.canvasY,
              penColorRef.current,
              PEN_05MM_STROKE_WIDTH
            );
          }
          lastDrawPointRef.current = { x: paperHit.canvasX, y: paperHit.canvasY };
        }
        return;
      }

      // Throttled dynamic cursor check (~30Hz) - avoids raycasting hundreds of times per second
      const now = performance.now();
      if (now - lastCursorCheck > 35) {
        lastCursorCheck = now;
        if (isWritingModeRef.current && isOpenCoverRef.current) {
          const paperHit = getRaycastHit(e);
          renderer.domElement.style.cursor = paperHit
            ? isEraserRef.current
              ? 'cell'
              : 'crosshair'
            : 'default';
        } else {
          renderer.domElement.style.cursor = isDraggingRef.current ? 'grabbing' : 'grab';
        }
      }

      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - previousPointerPosRef.current.x;
      const deltaY = e.clientY - previousPointerPosRef.current.y;
      previousPointerPosRef.current = { x: e.clientX, y: e.clientY };

      targetRotationRef.current.y += deltaX * 0.007;
      targetRotationRef.current.x = Math.max(
        -0.5,
        Math.min(0.5, targetRotationRef.current.x + deltaY * 0.006)
      );
    };

    const handlePointerUp = (e) => {
      if (isWritingOnPaperRef.current) {
        isWritingOnPaperRef.current = false;
        lastDrawPointRef.current = null;
        return;
      }

      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;

      const deltaX = e.clientX - touchStartRef.current.x;
      const deltaTime = Date.now() - touchStartRef.current.time;

      if (Math.abs(deltaX) > 60 && deltaTime < 400) {
        if (deltaX < 0 && activeIndexRef.current < NOTEPADS.length - 1) {
          onSelectIndex(activeIndexRef.current + 1);
        } else if (deltaX > 0 && activeIndexRef.current > 0) {
          onSelectIndex(activeIndexRef.current - 1);
        }
      }
    };

    const handlePointerCancel = () => {
      isDraggingRef.current = false;
      isWritingOnPaperRef.current = false;
      lastDrawPointRef.current = null;
    };

    const handleWheel = (e) => {
      if (isWritingModeRef.current) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      scrollAccumulatorRef.current += delta;

      if (scrollAccumulatorRef.current > 100) {
        scrollAccumulatorRef.current = 0;
        if (activeIndexRef.current < NOTEPADS.length - 1) {
          onSelectIndex(activeIndexRef.current + 1);
        }
      } else if (scrollAccumulatorRef.current < -100) {
        scrollAccumulatorRef.current = 0;
        if (activeIndexRef.current > 0) {
          onSelectIndex(activeIndexRef.current - 1);
        }
      }
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);
    domElement.addEventListener('wheel', handleWheel, { passive: true });

    // 6. Framerate-Independent Animation Render Loop with Cached Metrics
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.08); // Clamped delta prevents stutter/leaps
      const elapsedTime = clock.getElapsedTime();

      // Read pre-cached layout metrics (Zero layout thrashing/recalculation per frame!)
      const { targetCameraZ, visibleWorldWidth, isLargeScreen } = layoutMetricsRef.current;
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCameraZ, 8.0, delta);

      // First render offset sits at 67% screen X on desktop, completely unobstructed from welcome headline
      const firstRenderOffset = isLargeScreen ? 0.17 * visibleWorldWidth : 0;
      const targetGroupX =
        -activeIndexRef.current * SPACING +
        (activeIndexRef.current === 0 ? firstRenderOffset : 0);

      notepadsGroup.position.x = THREE.MathUtils.damp(
        notepadsGroup.position.x,
        targetGroupX,
        11.0,
        delta
      );

      // Auto rotation in radians per second (smooth on both 60Hz and 120Hz ProMotion displays)
      if (autoRotateRef.current && !isDraggingRef.current && !isWritingModeRef.current) {
        targetRotationRef.current.y += 0.45 * delta;
      }

      manualRotationRef.current.x = THREE.MathUtils.damp(
        manualRotationRef.current.x,
        targetRotationRef.current.x,
        14.0,
        delta
      );
      manualRotationRef.current.y = THREE.MathUtils.damp(
        manualRotationRef.current.y,
        targetRotationRef.current.y,
        14.0,
        delta
      );

      const activeIdx = activeIndexRef.current;

      notepadMeshes.forEach((mesh, idx) => {
        const diffFromActive = idx - activeIdx;
        const absDiff = Math.abs(diffFromActive);

        // Frustum distance culling: completely skip off-screen notepads
        if (absDiff > 1.8) {
          if (mesh.visible) mesh.visible = false;
          return;
        }
        if (!mesh.visible) mesh.visible = true;

        const isActive = idx === activeIdx;
        const bob = isWritingModeRef.current ? 0 : Math.sin(elapsedTime * 1.5 + idx) * 0.035;

        if (isActive) {
          mesh.position.y = THREE.MathUtils.damp(mesh.position.y, bob, 10.0, delta);
          mesh.position.z = THREE.MathUtils.damp(mesh.position.z, 0.35, 10.0, delta);

          mesh.rotation.x = manualRotationRef.current.x;
          mesh.rotation.y = manualRotationRef.current.y;
          mesh.rotation.z = 0;

          const targetCoverAngle = isOpenCoverRef.current ? -Math.PI * 0.84 : 0;
          mesh.userData.currentCoverAngle = THREE.MathUtils.damp(
            mesh.userData.currentCoverAngle,
            targetCoverAngle,
            10.0,
            delta
          );
          if (mesh.userData.frontCoverHinge) {
            mesh.userData.frontCoverHinge.rotation.x = mesh.userData.currentCoverAngle;
          }
        } else {
          mesh.position.y = THREE.MathUtils.damp(mesh.position.y, bob - 0.15, 10.0, delta);
          mesh.position.z = THREE.MathUtils.damp(mesh.position.z, -1.2, 10.0, delta);

          mesh.rotation.x = THREE.MathUtils.damp(mesh.rotation.x, 0.1, 8.0, delta);
          mesh.rotation.y = THREE.MathUtils.damp(
            mesh.rotation.y,
            diffFromActive > 0 ? -0.45 : 0.45,
            8.0,
            delta
          );
          mesh.rotation.z = THREE.MathUtils.damp(mesh.rotation.z, 0, 8.0, delta);

          mesh.userData.currentCoverAngle = THREE.MathUtils.damp(
            mesh.userData.currentCoverAngle,
            0,
            12.0,
            delta
          );
          if (mesh.userData.frontCoverHinge) {
            mesh.userData.frontCoverHinge.rotation.x = mesh.userData.currentCoverAngle;
          }
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
      domElement.removeEventListener('wheel', handleWheel);

      // Cleanly dispose all 3D notepad meshes, materials, and canvas textures
      notepadMeshes.forEach((mesh) => disposeNotepadMesh(mesh));
      disposeSharedGeometries(sharedGeometries);
      disposeSharedTextures(sharedTextures);

      dispose();
    };
  }, [onSelectIndex]);

  useEffect(() => {
    targetRotationRef.current = isWritingMode ? { x: 0.0, y: 0.0 } : { x: 0.08, y: 0.0 };
  }, [activeIndex, isWritingMode]);

  const handleClearPage = useCallback(() => {
    const activeMesh = notepadMeshesRef.current[activeIndex];
    if (activeMesh?.userData?.writablePaper) {
      activeMesh.userData.writablePaper.clear();
    }
  }, [activeIndex]);

  const handleSelectPrev = useCallback(() => {
    onSelectIndex(Math.max(0, activeIndex - 1));
  }, [activeIndex, onSelectIndex]);

  const handleSelectNext = useCallback(() => {
    onSelectIndex(Math.min(NOTEPADS.length - 1, activeIndex + 1));
  }, [activeIndex, onSelectIndex]);

  const handleResetAngle = useCallback(() => {
    targetRotationRef.current = isWritingMode ? { x: 0.0, y: 0.0 } : { x: 0.08, y: 0.0 };
  }, [isWritingMode]);

  const handleSelectColor = useCallback((hex) => {
    setPenColor(hex);
    setIsEraser(false);
  }, []);

  const handleToggleEraser = useCallback(() => {
    setIsEraser((prev) => !prev);
  }, []);

  const handleCloseWriting = useCallback(() => {
    toggleWritingMode(false);
  }, [toggleWritingMode]);

  return (
    <div className="relative w-full h-full select-none transform-gpu z-10">
      <div ref={containerRef} className="w-full h-full" />

      {/* 0.5mm Pen Floating Dock */}
      <PenToolbar
        isWritingMode={isWritingMode}
        penColor={penColor}
        onSelectColor={handleSelectColor}
        isEraser={isEraser}
        onToggleEraser={handleToggleEraser}
        onClearPage={handleClearPage}
        onCloseWriting={handleCloseWriting}
      />

      {/* Top-Right 3D Controls & Dynamic Bottom Actions */}
      <ViewerControls
        isWritingMode={isWritingMode}
        onToggleWritingMode={toggleWritingMode}
        isOpenCover={isOpenCover}
        onToggleCover={onToggleCover}
        autoRotate={autoRotate}
        onToggleAutoRotate={onToggleAutoRotate}
        onResetView={handleResetAngle}
        controlsXPercent={controlsXPercent}
      />

      {/* Carousel Chevron Navigation: hide Left arrow on index 0 to avoid cluttering welcome text */}
      {activeIndex > 0 && (
        <button
          onClick={handleSelectPrev}
          aria-label="Previous notepad"
          className="absolute left-2 sm:left-8 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#1c1c1a]/15 bg-white/70 hover:bg-white text-[#1c1c1a] flex items-center justify-center transition-all z-20 hover:scale-105 active:scale-95 shadow-sm"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]" />
        </button>
      )}

      <button
        onClick={handleSelectNext}
        disabled={activeIndex === NOTEPADS.length - 1}
        aria-label="Next notepad"
        className={`absolute right-2 sm:right-8 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#1c1c1a]/15 bg-white/70 hover:bg-white text-[#1c1c1a] flex items-center justify-center transition-all z-20 ${
          activeIndex === NOTEPADS.length - 1
            ? 'opacity-20 cursor-not-allowed'
            : 'hover:scale-105 active:scale-95 shadow-sm'
        }`}
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]" />
      </button>
    </div>
  );
});

export default Notepad3DViewer;
