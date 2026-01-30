import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  MeshReflectorMaterial,
  Html,
  PivotControls,
  OrbitControls,
  TransformControls,
  useHelper,
  BakeShadows,
  AccumulativeShadows,
  SoftShadows,
  RandomizedLight,
} from "@react-three/drei";
import { button, useControls } from "leva";
import { Perf } from "r3f-perf";
import * as THREE from "three";

//

const Experience = () => {
  // const squareRef = useRef();
  // const sphereRef = useRef();
  // const groupRef = useRef();
  const cubeRef = useRef();
  const directionalLightRef = useRef();

  // Helpers
  // useHelper(directionalLightRef, THREE.DirectionalLightHelper, 1);

  useFrame((state, delta) => {
    // squareRef.current.rotation.y += delta;
    cubeRef.current.rotation.y += delta * 0.5;
  });

  const { PerfVisible } = useControls({
    PerfVisible: true,
  });

  const { position, color, visible } = useControls("sphere", {
    position: {
      value: { x: -2, y: 0 },
      step: 0.01,
      joystick: "invertY",
    },
    color: "#ff0000",
    visible: true,
    clickMe: button(() => {
      console.log("Button clicked");
    }),
    choice: { options: ["a", "b", "c"] },
  });

  const { scale } = useControls("cube", {
    scale: {
      value: 1.5,
      step: 0.01,
      min: 0.5,
      max: 5,
    },
  });

  return (
    <>
      <color args={["ivory"]} attach="background" />
      {PerfVisible && <Perf position="top-left" />}
      {/* Orbit Controls */}
      <OrbitControls makeDefault />

      <AccumulativeShadows
        position={[0, -0.99, 0]}
        scale={10}
        color="#316b39"
        opacity={0.8}
      >
        <RandomizedLight
          amount={8}
          radius={1}
          ambient={0.5}
          intensity={3}
          position={[1, 2, 3]}
          bias={0.001}
        />
      </AccumulativeShadows>
      <directionalLight
        ref={directionalLightRef}
        position={[1, 2, 3]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={10}
        shadow-camera-top={5}
        shadow-camera-right={5}
        shadow-camera-bottom={-5}
        shadow-camera-left={-5}
      />

      <ambientLight intensity={0.5} />

      <PivotControls anchor={[0, 0, 0]} depthTest={false} lineWidth={2}>
        <mesh position={[position.x, position.y, 0]} castShadow>
          <sphereGeometry />
          <meshStandardMaterial color={color} />
          {/* <Html
            position={[2, 1, 0]}
            wrapperClass="label"
            center
            occlude={[sphereRef, cubeRef]}
          >
            THREEEEEEE
          </Html> */}
        </mesh>
      </PivotControls>

      <mesh ref={cubeRef} scale={scale} position-x={2} castShadow>
        <boxGeometry />
        <meshStandardMaterial color="red" />
      </mesh>
      {/* <TransformControls object={cubeRef} /> 
        Apparently transform control causes issues with shadows
      */}

      <mesh
        position-y={-1}
        rotation-x={-Math.PI * 0.5}
        scale={10}
        receiveShadow
      >
        <planeGeometry />
        {/* <MeshReflectorMaterial
          color="greenyellow"
          resolution={512}
          blur={[1000, 1000]}
          mixBlur={1}
          mirror={0.75}
        /> */}
        <meshStandardMaterial color="greenyellow" />
      </mesh>
    </>
  );
};

export default Experience;
