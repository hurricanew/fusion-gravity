import '@testing-library/jest-dom';

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
    observe() { }
    unobserve() { }
    disconnect() { }
};

// Mock HTMLCanvasElement.getContext
HTMLCanvasElement.prototype.getContext = jest.fn((contextId) => {
    // Return a mock context for WebGL
    if (contextId === 'webgl' || contextId === 'experimental-webgl' || contextId === 'webgl2') {
        return {
            getExtension: jest.fn(() => ({
                EXT_texture_filter_anisotropic: {}
            })),
            getParameter: jest.fn(() => 0),
            createTexture: jest.fn(),
            bindTexture: jest.fn(),
            texImage2D: jest.fn(),
            texParameteri: jest.fn(),
            activeTexture: jest.fn(),
            uniform1i: jest.fn(),
            uniform1f: jest.fn(),
            uniform3f: jest.fn(),
            enable: jest.fn(),
            disable: jest.fn(),
            blendFunc: jest.fn(),
            clearColor: jest.fn(),
            clear: jest.fn(),
            viewport: jest.fn(),
            createShader: jest.fn(),
            shaderSource: jest.fn(),
            compileShader: jest.fn(),
            getShaderParameter: jest.fn(() => true),
            getShaderInfoLog: jest.fn(),
            createProgram: jest.fn(),
            attachShader: jest.fn(),
            linkProgram: jest.fn(),
            getProgramParameter: jest.fn(() => true),
            useProgram: jest.fn(),
            createBuffer: jest.fn(),
            bindBuffer: jest.fn(),
            bufferData: jest.fn(),
            enableVertexAttribArray: jest.fn(),
            vertexAttribPointer: jest.fn(),
            drawArrays: jest.fn(),
            drawElements: jest.fn(),
            // Add other necessary WebGL methods as needed
            canvas: {
                width: 0,
                height: 0,
                style: {},
            },
        };
    }

    // Default 2D mock (if needed elsewhere)
    return {
        fillRect: jest.fn(),
        clearRect: jest.fn(),
        getImageData: jest.fn((x, y, w, h) => ({ data: new Array(w * h * 4) })),
        putImageData: jest.fn(),
        createImageData: jest.fn(() => []),
        setTransform: jest.fn(),
        drawImage: jest.fn(),
        save: jest.fn(),
        fillText: jest.fn(),
        restore: jest.fn(),
        beginPath: jest.fn(),
        moveTo: jest.fn(),
        lineTo: jest.fn(),
        closePath: jest.fn(),
        stroke: jest.fn(),
        translate: jest.fn(),
        scale: jest.fn(),
        rotate: jest.fn(),
        arc: jest.fn(),
        fill: jest.fn(),
        measureText: jest.fn(() => ({ width: 0 })),
        transform: jest.fn(),
        rect: jest.fn(),
        clip: jest.fn(),
        createRadialGradient: jest.fn(() => ({ addColorStop: jest.fn() })),
    };
});
