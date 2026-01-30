import "./style.css";
import ReactDOM from "react-dom/client";
import { Canvas } from "@react-three/fiber";
import Experience from "./Experience";
import * as THREE from "three";

const root = ReactDOM.createRoot(document.querySelector("#root"));

root.render(
  <>
    <Canvas
      camera={{ fov: 45, near: 0.1, far: 200, position: [-3, 3, 10] }}
      shadows={true}
      // onCreated={created}
    >
      <Experience />
    </Canvas>
  </>,
);
