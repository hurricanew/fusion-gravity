'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export default function Nebula() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // 1. Scene Initialization
        const scene = new THREE.Scene();
        scene.background = new THREE.Color('#020207');
        scene.fog = new THREE.FogExp2(0x020207, 0.001); // Subtle depth

        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.z = 50;
        camera.position.y = 20;

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        containerRef.current.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;

        // 2. Primordial Dust Generation
        const particleCount = 20000;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        const colorPalette = [
            new THREE.Color(0x4b0082), // Deep Purple
            new THREE.Color(0x1e90ff), // Stellar Blue
            new THREE.Color(0x8b4513), // Dust Brown
        ];

        for (let i = 0; i < particleCount; i++) {
            // Gaussian distribution
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            // Flattening the sphere slightly to make it somewhat disc-like but still cloudy
            // Using a normal distribution approx for density concentration at center
            const u = Math.random();
            const v = Math.random();
            // Box-Muller transform for normal distribution
            const normalRand = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);

            const dist = Math.abs(normalRand) * 15; // Spread factor

            const x = dist * Math.sin(phi) * Math.cos(theta);
            const y = (dist * Math.sin(phi) * Math.sin(theta)) * 0.5; // Flatten Y slightly
            const z = dist * Math.cos(phi);

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;

            // Colors
            const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];

            // Vary lightness slightly
            const variance = (Math.random() - 0.5) * 0.2;
            colors[i * 3] = Math.min(1, Math.max(0, color.r + variance));
            colors[i * 3 + 1] = Math.min(1, Math.max(0, color.g + variance));
            colors[i * 3 + 2] = Math.min(1, Math.max(0, color.b + variance));
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        // 4. Material & Shading
        // Generate soft circular sprite
        const getTexture = () => {
            const canvas = document.createElement('canvas');
            canvas.width = 32;
            canvas.height = 32;
            const ctx = canvas.getContext('2d');
            if (!ctx) return null; // Should not happen

            const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
            gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
            gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
            gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, 32, 32);

            const texture = new THREE.Texture(canvas);
            texture.needsUpdate = true;
            return texture;
        };

        const material = new THREE.PointsMaterial({
            size: 0.5,
            map: getTexture() || undefined,
            vertexColors: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            transparent: true,
            opacity: 0.6,
        });

        const particles = new THREE.Points(geometry, material);
        scene.add(particles);

        // Animation variables
        let time = 0;

        // Animation Loop
        const animate = () => {
            requestAnimationFrame(animate);
            time += 0.001;

            controls.update();

            // 5. Birth Motion
            // Slow Y-axis rotation
            particles.rotation.y = time * 0.5;

            // Gradual inward collapse (very subtle visual approximation)
            // We can manipulate the scale slightly to simulate collapse over a long period
            // or just keep it rotating for now as the 'start' state.
            // Let's add a pulsing effect to simulate 'breathing' of the cloud
            const pulse = 1 - Math.sin(time * 2) * 0.02;
            particles.scale.set(pulse, pulse, pulse);


            renderer.render(scene, camera);
        };

        animate();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);

        const currentContainer = containerRef.current;

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
            if (currentContainer) {
                currentContainer.removeChild(renderer.domElement);
            }
            geometry.dispose();
            material.dispose();
        };
    }, []);

    return <div ref={containerRef} style={{ width: '100vw', height: '100vh', overflow: 'hidden' }} />;
}
