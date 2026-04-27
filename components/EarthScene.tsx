'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function EarthScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const w = container.clientWidth;
    const h = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
    camera.position.z = w < 640 ? 10 : 8;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0x111133, 1.5));
    const sunLight = new THREE.DirectionalLight(0xfff5e0, 3.5);
    sunLight.position.set(5, 3, 5);
    sunLight.castShadow = true;
    scene.add(sunLight);
    const fillLight = new THREE.DirectionalLight(0x223366, 0.3);
    fillLight.position.set(-5, -2, -5);
    scene.add(fillLight);

    // Textures
    const textureLoader = new THREE.TextureLoader();
    const BASE = 'https://raw.githubusercontent.com/mrdoob/three.js/r160/examples/textures/planets/';
    const colorMap  = textureLoader.load(BASE + 'earth_atmos_2048.jpg');
    const specMap   = textureLoader.load(BASE + 'earth_specular_2048.jpg');
    const normalMap = textureLoader.load(BASE + 'earth_normal_2048.jpg');
    const cloudMap  = textureLoader.load(BASE + 'earth_clouds_1024.png');
    colorMap.colorSpace = THREE.SRGBColorSpace;

    // Earth
    const earthMaterial = new THREE.MeshPhongMaterial({
      map:         colorMap,
      specularMap: specMap,
      specular:    new THREE.Color(0x111111),
      shininess:   8,
      normalMap:   normalMap,
      normalScale: new THREE.Vector2(1.2, 1.2),
      bumpMap:     normalMap,
      bumpScale:   0.06,
    });
    const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 256, 256), earthMaterial);
    earth.castShadow = true;
    earth.receiveShadow = true;
    scene.add(earth);

    // Clouds
    const cloudMaterial = new THREE.MeshPhongMaterial({
      map:         cloudMap,
      transparent: true,
      opacity:     0.85,
      depthWrite:  false,
      blending:    THREE.NormalBlending,
      side:        THREE.FrontSide,
    });
    const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.012, 128, 128), cloudMaterial);
    scene.add(clouds);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping  = true;
    controls.dampingFactor  = 0.05;
    controls.autoRotate     = false;
    controls.enableZoom     = false;
    controls.minDistance    = 1.3;
    controls.maxDistance    = 10;

    // Resize
    const handleResize = () => {
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      camera.position.z = cw < 640 ? 5 : 8;
      renderer.setSize(cw, ch);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      controls.update();
      earth.rotation.y  += -0.002;
      clouds.rotation.y += -0.0023;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0" />;
}
