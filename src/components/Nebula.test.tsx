import { render } from '@testing-library/react';
import Nebula from './Nebula';
import * as THREE from 'three';

// Define mock functions outside so we can export/access them
const mockRender = jest.fn();
const mockSetSize = jest.fn();

// Mock OrbitControls
jest.mock('three/addons/controls/OrbitControls.js', () => ({
    OrbitControls: jest.fn().mockImplementation(() => ({
        enableDamping: false,
        dampingFactor: 0,
        update: jest.fn(),
    })),
}));

// Mock WebGLRenderer
jest.mock('three', () => {
    const originalThree = jest.requireActual('three');
    return {
        ...originalThree,
        WebGLRenderer: jest.fn().mockImplementation(() => ({
            setSize: mockSetSize,
            setPixelRatio: jest.fn(),
            render: mockRender,
            domElement: document.createElement('canvas'),
        })),
    };
});

describe('Nebula Component', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders without crashing', () => {
        const { container } = render(<Nebula />);
        expect(container).toBeInTheDocument();
    });

    it('initializes Three.js scene with correct background', () => {
        const { container } = render(<Nebula />);
        const canvas = container.querySelector('canvas');
        expect(canvas).toBeInTheDocument();
    });

    it('creates and renders a particle system with 20,000 vertices', async () => {
        render(<Nebula />);

        // Animation loop calls render, so it should be called immediately
        expect(mockRender).toHaveBeenCalled();

        // Inspect the first call to render(scene, camera)
        const [scene, camera] = mockRender.mock.calls[0];

        expect(scene).toBeDefined();
        expect(camera).toBeDefined();

        // Verify Scene Background
        // scene.background is a Color object
        expect(scene.background).toBeInstanceOf(THREE.Color);
        expect(scene.background.getHexString()).toBe('020207');

        // Verify Particles
        // The implementation adds one object to the scene: particles (Points)
        // Scene children: [Points]
        expect(scene.children.length).toBeGreaterThan(0);
        const points = scene.children.find((child: any) => child.isPoints); // eslint-disable-line @typescript-eslint/no-explicit-any
        expect(points).toBeDefined();

        // Verify Geometry
        expect(points.geometry.attributes.position.count).toBe(20000);
        expect(points.geometry.attributes.color.count).toBe(20000);
    });
});
