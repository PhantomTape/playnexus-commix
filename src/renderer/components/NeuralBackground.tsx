import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

function NeuralNetwork() {
  const nodesRef = useRef<THREE.Group>(null);
  const linesRef = useRef<THREE.Group>(null);
  
  const nodes = useMemo(() => {
    const count = 15;
    const positions: [number, number, number][] = [];
    for (let i = 0; i < count; i++) {
      positions.push([
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10
      ]);
    }
    return positions;
  }, []);
  
  const connections = useMemo(() => {
    const conns: Array<[[number, number, number], [number, number, number]]> = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (Math.random() > 0.7) {
          conns.push([nodes[i], nodes[j]]);
        }
      }
    }
    return conns;
  }, [nodes]);
  
  useFrame((state) => {
    if (nodesRef.current) {
      nodesRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });
  
  return (
    <group>
      <group ref={nodesRef}>
        {nodes.map((node, i) => (
          <mesh key={i} position={node}>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial
              color="#ff00ff"
              emissive="#8a2be2"
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}
      </group>
      <group ref={linesRef}>
        {connections.map((conn, i) => (
          <Line
            key={i}
            points={conn}
            color="#ff00ff"
            lineWidth={0.5}
            transparent
            opacity={0.3}
          />
        ))}
      </group>
    </group>
  );
}

export const NeuralBackground: React.FC = () => {
  const [packets, setPackets] = React.useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);
  
  useEffect(() => {
    const newPackets: Array<{ id: number; x: number; y: number; delay: number }> = [];
    for (let i = 0; i < 20; i++) {
      newPackets.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 15
      });
    }
    setPackets(newPackets);
  }, []);
  
  return (
    <div className="neural-bg">
      <div className="matrix-stream"></div>
      <div className="wireframe-grid"></div>
      <div className="holo-scanlines"></div>
      
      {/* Neural Nodes */}
      {[10, 30, 50, 70, 90].map((top, i) => (
        [15, 35, 55, 75, 85].map((left, j) => (
          <div
            key={`${i}-${j}`}
            className="neural-node"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              animationDelay: `${(i + j) * 0.3}s`
            }}
          />
        ))
      )).flat()}
      
      {/* Data Packets */}
      {packets.map((packet) => (
        <div
          key={packet.id}
          className="data-packet"
          style={{
            top: `${packet.y}%`,
            left: `${packet.x}%`,
            animationDelay: `${packet.delay}s`,
            animationDuration: `${15 + Math.random() * 10}s`
          }}
        />
      ))}
      
      <Canvas
        camera={{ position: [0, 0, 15], fov: 75 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ff00ff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8a2be2" />
        <NeuralNetwork />
      </Canvas>
    </div>
  );
};

