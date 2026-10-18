'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import {
  Box3,
  Group,
  LoopRepeat,
  MathUtils,
  PerspectiveCamera,
  Vector3,
} from 'three';

const TARGET_HEIGHT = 3.5;
const FINAL_SCALE = 1.3;
const FIT_PADDING = 1.3;

const MAX_ROTATION_Y = MathUtils.degToRad(90);
const ROTATION_SMOOTHING = 4;

const BASE_POSITION: [number, number, number] = [0, -0.4, 0];

type AvatarProps = {
  active: boolean;
  // Normalized cursor X (-1 to 1), written by the About section.
  pointerRef: { current: { x: number } };
};

export default function Avastar({ active, pointerRef }: AvatarProps) {
  const { scene, animations } = useGLTF('/model.glb');
  const { actions } = useAnimations(animations, scene);

  const camera = useThree(
    (state) => state.camera
  ) as PerspectiveCamera;

  const size = useThree((state) => state.size);

  const outerRef = useRef<Group>(null);
  const motionRef = useRef<Group>(null);
  const modelRef = useRef<Group>(null);

  const entranceStart = useRef<number | null>(null);
  const targetRotationY = useRef(0);

  // Measure and center the model.
  const fit = useMemo(() => {
    scene.updateMatrixWorld(true);

    const box = new Box3().setFromObject(scene, true);
    const dimensions = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());

    const valid = Number.isFinite(dimensions.y) && dimensions.y > 0;

    const scale = valid ? TARGET_HEIGHT / dimensions.y : 1;

    return {
      scale,
      position: valid
        ? ([
            -center.x * scale,
            -center.y * scale,
            -center.z * scale,
          ] as [number, number, number])
        : ([0, 0, 0] as [number, number, number]),
      width: valid
        ? Math.max(dimensions.x, dimensions.z) * scale
        : TARGET_HEIGHT / 2,
    };
  }, [scene]);

  // Prevent parts of the model from being culled.
  useEffect(() => {
    scene.traverse((object) => {
      object.frustumCulled = false;
    });
  }, [scene]);

  // Play the model's first available animation.
  useEffect(() => {
    const action = Object.values(actions).find(
      (animation) => animation != null
    );

    if (!action) return;

    action.reset().setLoop(LoopRepeat, Infinity).fadeIn(0.6).play();

    return () => {
      action.fadeOut(0.25);
      action.stop();
    };
  }, [actions]);

  // Position the camera so the avatar fits in view.
  useLayoutEffect(() => {
    if (size.width === 0 || size.height === 0) return;

    const aspect = size.width / size.height;
    const tanHalf = Math.tan(MathUtils.degToRad(camera.fov / 2));

    const height = TARGET_HEIGHT * FINAL_SCALE * FIT_PADDING;
    const width = fit.width * FINAL_SCALE * FIT_PADDING;

    const distance =
      Math.max(height / 2 / tanHalf, width / 2 / (tanHalf * aspect)) +
      (fit.width * FINAL_SCALE) / 2;

    camera.position.set(0, 0, distance);
    camera.near = 0.1;
    camera.far = distance * 20;
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [fit, camera, size]);

  // Initialize fixed position and rotation.
  useLayoutEffect(() => {
    if (outerRef.current) {
      outerRef.current.position.set(...BASE_POSITION);
      outerRef.current.scale.setScalar(0);
    }

    if (motionRef.current) {
      motionRef.current.position.set(0, 0, 0);
      motionRef.current.rotation.set(0, 0, 0);
    }

    if (modelRef.current) {
      modelRef.current.position.set(...fit.position);
      modelRef.current.scale.setScalar(fit.scale);
    }

    targetRotationY.current = 0;
  }, [fit]);

  useFrame(({ clock }, delta) => {
    const outer = outerRef.current;
    const motion = motionRef.current;
    const model = modelRef.current;
    const time = clock.elapsedTime;

    // Entrance and exit scaling.
    if (outer) {
      if (active && entranceStart.current === null) {
        entranceStart.current = time;
      }

      if (!active) {
        entranceStart.current = null;
      }

      const targetScale = active ? FINAL_SCALE : 0;

      const eased = MathUtils.damp(
        outer.scale.x,
        targetScale,
        active ? 3.2 : 5,
        delta
      );

      const elapsed =
        entranceStart.current === null ? 99 : time - entranceStart.current;

      const bounce =
        active && elapsed < 0.9
          ? Math.sin(elapsed * 11) * Math.exp(-elapsed * 4) * 0.045
          : 0;

      const next =
        Math.abs(eased - targetScale) < 0.001 && bounce === 0
          ? targetScale
          : eased + bounce;

      outer.scale.setScalar(Math.max(0, next));

      // Keep the avatar at a fixed position.
      outer.position.set(...BASE_POSITION);
    }

    // Cursor (tracked across the whole About section) controls Y rotation only.
    if (motion) {
      targetRotationY.current = MathUtils.clamp(
        pointerRef.current.x * MAX_ROTATION_Y,
        -MAX_ROTATION_Y,
        MAX_ROTATION_Y
      );

      motion.rotation.y = MathUtils.damp(
        motion.rotation.y,
        targetRotationY.current,
        ROTATION_SMOOTHING,
        delta
      );

      motion.rotation.x = 0;
      motion.rotation.z = 0;
      motion.position.set(0, 0, 0);
    }

    // Keep the model at a constant size and position.
    if (model) {
      model.scale.setScalar(fit.scale);
      model.position.set(...fit.position);
    }
  });

  return (
    <group ref={outerRef} position={BASE_POSITION}>
      <group ref={motionRef} position={[0, 0, 0]}>
        <group ref={modelRef} position={fit.position}>
          <primitive object={scene} />
        </group>
      </group>
    </group>
  );
}

useGLTF.preload('/model.glb');