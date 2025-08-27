import React, { useEffect, useRef } from 'react';

interface MatrixBackgroundProps {
  theme: 'dark' | 'light' | 'neon';
  cursorX?: number;
  cursorY?: number;
}

const MatrixBackground: React.FC<MatrixBackgroundProps> = ({ theme, cursorX = 0, cursorY = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollY = useRef(0);
  const animationId = useRef<number>();
  const cursorInfluence = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track scroll position for 3D animation
    const handleScroll = () => {
      scrollY.current = window.scrollY * 0.5;
    };
    window.addEventListener('scroll', handleScroll);

    // Smooth cursor influence
    const updateCursorInfluence = () => {
      cursorInfluence.current.x += (cursorX - cursorInfluence.current.x) * 0.3;
      cursorInfluence.current.y += (cursorY - cursorInfluence.current.y) * 0.3;
    };

    // Tech Grid System
    class TechGrid {
      gridSize: number;
      pulsePhase: number;
      lines: Array<{x: number, y: number, type: 'vertical' | 'horizontal', opacity: number}>;

      constructor() {
        this.gridSize = 80;
        this.pulsePhase = 0;
        this.lines = [];
        this.generateSelectiveLines();
      }

      generateSelectiveLines() {
        // Only create select grid lines for a cleaner look
        for (let x = 0; x < canvas.width; x += this.gridSize * 2) {
          if (Math.random() > 0.7) {
            this.lines.push({
              x: x,
              y: 0,
              type: 'vertical',
              opacity: 0.1 + Math.random() * 0.2
            });
          }
        }
        
        for (let y = 0; y < canvas.height; y += this.gridSize * 2) {
          if (Math.random() > 0.7) {
            this.lines.push({
              x: 0,
              y: y,
              type: 'horizontal',
              opacity: 0.1 + Math.random() * 0.2
            });
          }
        }
      }

      update() {
        this.pulsePhase += 0.02;
      }

      render(ctx: CanvasRenderingContext2D) {
        const colors = this.getColors();
        ctx.save();
        ctx.strokeStyle = colors.grid;
        ctx.lineWidth = 0.5;

        // Render selective grid lines
        this.lines.forEach(line => {
          const pulse = Math.sin(this.pulsePhase + (line.x + line.y) * 0.005) * 0.2 + 0.8;
          
          // Cursor influence
          const distanceToCursor = line.type === 'vertical' 
            ? Math.abs(line.x - cursorInfluence.current.x)
            : Math.abs(line.y - cursorInfluence.current.y);
          const cursorEffect = Math.max(0, 1 - distanceToCursor / 300);
          const finalAlpha = (line.opacity * pulse) + (cursorEffect * 0.3);
          
          ctx.globalAlpha = Math.min(finalAlpha, 0.4);
          ctx.beginPath();
          
          if (line.type === 'vertical') {
            ctx.moveTo(line.x, 0);
            ctx.lineTo(line.x, canvas.height);
          } else {
            ctx.moveTo(0, line.y);
            ctx.lineTo(canvas.width, line.y);
          }
          
          ctx.stroke();
        });

        ctx.restore();
      }

      getColors() {
        switch (theme) {
          case 'dark':
            return { grid: '#8b5cf6' }; // Purple
          case 'light':
            return { grid: '#7c3aed' }; // Darker purple
          case 'neon':
            return { grid: '#a855f7' }; // Bright purple
          default:
            return { grid: '#8b5cf6' };
        }
      }
    }

    // Circuit Nodes
    class CircuitNode {
      x: number;
      y: number;
      type: 'processor' | 'memory' | 'io' | 'power';
      pulsePhase: number;
      connections: CircuitNode[];

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.type = ['processor', 'memory', 'io', 'power'][Math.floor(Math.random() * 4)] as any;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.connections = [];
      }

      update() {
        this.pulsePhase += 0.03;
      }

      render(ctx: CanvasRenderingContext2D) {
        const colors = this.getColors();
        const pulse = Math.sin(this.pulsePhase) * 0.4 + 0.6;
        
        // Cursor influence on nodes
        const distanceToCursor = Math.sqrt(
          Math.pow(this.x - cursorInfluence.current.x, 2) + 
          Math.pow(this.y - cursorInfluence.current.y, 2)
        );
        const cursorEffect = Math.max(0, 1 - distanceToCursor / 150);
        const enhancedPulse = pulse + (cursorEffect * 0.6);
        
        ctx.save();
        ctx.globalAlpha = Math.min(enhancedPulse, 1);
        ctx.fillStyle = colors.node;
        ctx.strokeStyle = colors.node;
        ctx.lineWidth = 2 + (cursorEffect * 2);
        
        // Enhanced glow near cursor
        if (cursorEffect > 0.3) {
          ctx.shadowBlur = 10 + (cursorEffect * 15);
          ctx.shadowColor = colors.node;
        }

        // Draw node based on type
        switch (this.type) {
          case 'processor':
            ctx.fillRect(this.x - 8, this.y - 8, 16, 16);
            ctx.strokeRect(this.x - 8, this.y - 8, 16, 16);
            break;
          case 'memory':
            ctx.beginPath();
            ctx.arc(this.x, this.y, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            break;
          case 'io':
            ctx.beginPath();
            ctx.moveTo(this.x, this.y - 8);
            ctx.lineTo(this.x + 8, this.y + 8);
            ctx.lineTo(this.x - 8, this.y + 8);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
          case 'power':
            ctx.beginPath();
            ctx.moveTo(this.x - 8, this.y - 4);
            ctx.lineTo(this.x + 8, this.y - 4);
            ctx.lineTo(this.x + 8, this.y + 4);
            ctx.lineTo(this.x - 8, this.y + 4);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
        }

        ctx.restore();

        // Draw connections
        this.connections.forEach(node => {
          ctx.save();
          ctx.globalAlpha = 0.4 * pulse;
          ctx.strokeStyle = colors.connection;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(this.x, this.y);
          ctx.lineTo(node.x, node.y);
          ctx.stroke();
          ctx.restore();
        });
      }

      getColors() {
        switch (theme) {
          case 'dark':
            return { node: '#c4b5fd', connection: '#8b5cf6' };
          case 'light':
            return { node: '#8b5cf6', connection: '#7c3aed' };
          case 'neon':
            return { node: '#d946ef', connection: '#a855f7' };
          default:
            return { node: '#c4b5fd', connection: '#8b5cf6' };
        }
      }
    }

    // 3D Floating Cubes
    class FloatingCube3D {
      x: number;
      y: number;
      z: number;
      size: number;
      rotationX: number;
      rotationY: number;
      rotationZ: number;
      rotSpeedX: number;
      rotSpeedY: number;
      rotSpeedZ: number;
      baseZ: number;
      pulsePhase: number;
      connections: FloatingCube3D[];
      signalPhase: number;
      isTransmitting: boolean;

      constructor(x: number, y: number, z: number, size: number) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.baseZ = z;
        this.size = size;
        this.rotationX = Math.random() * Math.PI * 2;
        this.rotationY = Math.random() * Math.PI * 2;
        this.rotationZ = Math.random() * Math.PI * 2;
        this.rotSpeedX = (Math.random() - 0.5) * 0.02;
        this.rotSpeedY = (Math.random() - 0.5) * 0.02;
        this.rotSpeedZ = (Math.random() - 0.5) * 0.02;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.connections = [];
        this.signalPhase = Math.random() * Math.PI * 2;
        this.isTransmitting = Math.random() > 0.7; // 30% chance to transmit
      }

      update() {
        this.rotationX += this.rotSpeedX;
        this.rotationY += this.rotSpeedY;
        this.rotationZ += this.rotSpeedZ;
        this.pulsePhase += 0.03;
        this.signalPhase += 0.08;
        
        // Randomly change transmission state
        if (Math.random() > 0.995) {
          this.isTransmitting = !this.isTransmitting;
        }

        // Move based on scroll
        this.z = this.baseZ + scrollY.current * 2;

        // Infinite cycling - reset position when too far in either direction
        const cycleDistance = 8000;
        if (this.z > cycleDistance) {
          this.z = this.baseZ - cycleDistance * 2;
        } else if (this.z < -cycleDistance) {
          this.z = this.baseZ + cycleDistance * 2;
        }
      }

      project() {
        const fov = 800;
        const distance = fov + this.z;
        
        if (distance <= 0) return null;

        const scale = fov / distance;
        const projectedX = (this.x * scale) + canvas.width / 2;
        const projectedY = (this.y * scale) + canvas.height / 2;
        const projectedSize = this.size * scale;

        return {
          x: projectedX,
          y: projectedY,
          size: projectedSize,
          scale: scale,
          distance: distance
        };
      }

      render(ctx: CanvasRenderingContext2D) {
        const projection = this.project();
        if (!projection || projection.size < 1) return;

        const { x, y, size, scale } = projection;
        const alpha = Math.min(scale * 0.8, 1);
        const pulse = Math.sin(this.pulsePhase) * 0.3 + 0.7;

        // Render signal lines to connected cubes
        this.renderSignalLines(ctx);
        ctx.save();
        ctx.translate(x, y);
        ctx.globalAlpha = alpha * pulse;

        // Get cube vertices and render
        const vertices = this.getCubeVertices(size);
        const rotatedVertices = this.rotateVertices(vertices);
        this.drawCubeFaces(ctx, rotatedVertices, scale);

        ctx.restore();
      }

      renderSignalLines(ctx: CanvasRenderingContext2D) {
        if (!this.isTransmitting) return;

        const myProjection = this.project();
        if (!myProjection) return;

        const colors = this.getColors();
        const signalIntensity = Math.sin(this.signalPhase) * 0.5 + 0.5;

        this.connections.forEach(targetCube => {
          const targetProjection = targetCube.project();
          if (!targetProjection) return;

          // Calculate 3D distance for signal strength
          const distance3D = Math.sqrt(
            Math.pow(this.x - targetCube.x, 2) +
            Math.pow(this.y - targetCube.y, 2) +
            Math.pow(this.z - targetCube.z, 2)
          );

          // Signal strength based on distance and projection scale
          const signalStrength = Math.min(myProjection.scale * targetProjection.scale, 1) * 
                                (1 - Math.min(distance3D / 1000, 1));

          if (signalStrength < 0.1) return;

          ctx.save();
          
          // Main signal line
          ctx.globalAlpha = signalStrength * signalIntensity * 0.8;
          ctx.strokeStyle = `rgb(${colors.r}, ${colors.g}, ${colors.b})`;
          ctx.lineWidth = 2 * signalStrength;
          ctx.shadowBlur = 8;
          ctx.shadowColor = `rgba(${colors.r}, ${colors.g}, ${colors.b}, 0.8)`;
          
          ctx.beginPath();
          ctx.moveTo(myProjection.x, myProjection.y);
          ctx.lineTo(targetProjection.x, targetProjection.y);
          ctx.stroke();

          // Animated signal pulse
          const pulsePosition = (Math.sin(this.signalPhase * 2) + 1) / 2;
          const pulseX = myProjection.x + (targetProjection.x - myProjection.x) * pulsePosition;
          const pulseY = myProjection.y + (targetProjection.y - myProjection.y) * pulsePosition;

          ctx.globalAlpha = signalStrength * signalIntensity;
          ctx.fillStyle = `rgb(${colors.r}, ${colors.g}, ${colors.b})`;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(pulseX, pulseY, 3 * signalStrength, 0, Math.PI * 2);
          ctx.fill();

          // Secondary glow line
          ctx.globalAlpha = signalStrength * signalIntensity * 0.3;
          ctx.strokeStyle = `rgb(${Math.min(colors.r + 50, 255)}, ${Math.min(colors.g + 50, 255)}, ${Math.min(colors.b + 50, 255)})`;
          ctx.lineWidth = 6 * signalStrength;
          ctx.shadowBlur = 15;
          ctx.beginPath();
          ctx.moveTo(myProjection.x, myProjection.y);
          ctx.lineTo(targetProjection.x, targetProjection.y);
          ctx.stroke();

          ctx.restore();
        });
      }

      getCubeVertices(size: number) {
        const s = size / 2;
        return [
          [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s], // Back face
          [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s]      // Front face
        ];
      }

      rotateVertices(vertices: number[][]) {
        return vertices.map(vertex => {
          let [x, y, z] = vertex;

          // Rotate around X axis
          const cosX = Math.cos(this.rotationX);
          const sinX = Math.sin(this.rotationX);
          const y1 = y * cosX - z * sinX;
          const z1 = y * sinX + z * cosX;
          y = y1;
          z = z1;

          // Rotate around Y axis
          const cosY = Math.cos(this.rotationY);
          const sinY = Math.sin(this.rotationY);
          const x1 = x * cosY + z * sinY;
          const z2 = -x * sinY + z * cosY;
          x = x1;
          z = z2;

          // Rotate around Z axis
          const cosZ = Math.cos(this.rotationZ);
          const sinZ = Math.sin(this.rotationZ);
          const x2 = x * cosZ - y * sinZ;
          const y2 = x * sinZ + y * cosZ;
          x = x2;
          y = y2;

          return [x, y, z];
        });
      }

      drawCubeFaces(ctx: CanvasRenderingContext2D, vertices: number[][], scale: number) {
        const faces = [
          [0, 1, 2, 3], // Back
          [4, 7, 6, 5], // Front
          [0, 4, 5, 1], // Bottom
          [2, 6, 7, 3], // Top
          [0, 3, 7, 4], // Left
          [1, 5, 6, 2]  // Right
        ];

        const colors = this.getColors();

        faces.forEach((face) => {
          const faceVertices = face.map(i => vertices[i]);
          
          // Calculate face normal for depth sorting
          const normal = this.calculateNormal(faceVertices);
          if (normal.z < 0) return; // Back-face culling

          ctx.beginPath();
          ctx.moveTo(faceVertices[0][0], faceVertices[0][1]);
          
          for (let i = 1; i < faceVertices.length; i++) {
            ctx.lineTo(faceVertices[i][0], faceVertices[i][1]);
          }
          
          ctx.closePath();

          // Fill face with tech pattern
          const brightness = Math.abs(normal.z) * 0.8 + 0.2;
          ctx.fillStyle = `rgba(${colors.r}, ${colors.g}, ${colors.b}, ${brightness * 0.3})`;
          ctx.fill();

          // Stroke edges with tech glow
          ctx.strokeStyle = `rgba(${colors.r}, ${colors.g}, ${colors.b}, ${brightness})`;
          ctx.lineWidth = Math.max(scale * 2, 0.5);
          ctx.shadowBlur = 5;
          ctx.shadowColor = `rgba(${colors.r}, ${colors.g}, ${colors.b}, 0.5)`;
          ctx.stroke();
          ctx.shadowBlur = 0;
        });
      }

      calculateNormal(vertices: number[][]) {
        const v1 = [
          vertices[1][0] - vertices[0][0],
          vertices[1][1] - vertices[0][1],
          vertices[1][2] - vertices[0][2]
        ];
        const v2 = [
          vertices[2][0] - vertices[0][0],
          vertices[2][1] - vertices[0][1],
          vertices[2][2] - vertices[0][2]
        ];

        return {
          x: v1[1] * v2[2] - v1[2] * v2[1],
          y: v1[2] * v2[0] - v1[0] * v2[2],
          z: v1[0] * v2[1] - v1[1] * v2[0]
        };
      }

      getColors() {
        switch (theme) {
          case 'dark':
            return { r: 139, g: 92, b: 246 }; // Purple
          case 'light':
            return { r: 124, g: 58, b: 237 }; // Darker purple
          case 'neon':
            return { r: 168, g: 85, b: 247 }; // Bright purple
          default:
            return { r: 139, g: 92, b: 246 };
        }
      }
    }

    // Data Streams
    class DataStream {
      x: number;
      y: number;
      characters: string[];
      speed: number;
      opacity: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.characters = this.generateTechChars();
        this.speed = 1 + Math.random() * 2;
        this.opacity = 0.3 + Math.random() * 0.4;
      }

      generateTechChars() {
        const chars = '01ABCDEFabcdef{}[]<>()+-*/=';
        const result = [];
        for (let i = 0; i < 8; i++) {
          result.push(chars[Math.floor(Math.random() * chars.length)]);
        }
        return result;
      }

      update() {
        this.y += this.speed;
        if (this.y > canvas.height + 100) {
          this.y = -100;
          this.x = Math.random() * canvas.width;
          this.characters = this.generateTechChars();
        }
      }

      render(ctx: CanvasRenderingContext2D) {
        const colors = this.getColors();
        ctx.save();
        ctx.font = '14px JetBrains Mono, monospace';
        ctx.globalAlpha = this.opacity;

        this.characters.forEach((char, index) => {
          const charY = this.y + (index * 20);
          const alpha = 1 - (index / this.characters.length);
          ctx.globalAlpha = this.opacity * alpha;
          ctx.fillStyle = colors.text;
          ctx.shadowBlur = 3;
          ctx.shadowColor = colors.text;
          ctx.fillText(char, this.x, charY);
        });

        ctx.restore();
      }

      getColors() {
        switch (theme) {
          case 'dark':
            return { text: '#c4b5fd' };
          case 'light':
            return { text: '#8b5cf6' };
          case 'neon':
            return { text: '#d946ef' };
          default:
            return { text: '#c4b5fd' };
        }
      }
    }

    // Initialize all elements
    const techGrid = new TechGrid();
    const cubes: FloatingCube3D[] = [];
    const circuitNodes: CircuitNode[] = [];
    const dataStreams: DataStream[] = [];

    // Create 3D cubes
    for (let i = 0; i < 120; i++) {
      const x = (Math.random() - 0.5) * 1500;
      const y = (Math.random() - 0.5) * 1000;
      
      // Distribute cubes from far behind camera to far in front
      // This ensures cubes are preloaded behind the camera
      const z = Math.random() * 16000 - 8000; // Range: -8000 to +8000
      const size = 15 + Math.random() * 25;
      cubes.push(new FloatingCube3D(x, y, z, size));
    }

    // Create circuit nodes
    for (let i = 0; i < 8; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      circuitNodes.push(new CircuitNode(x, y));
    }

    // Connect nearby nodes
    circuitNodes.forEach(node => {
      const nearby = circuitNodes.filter(other => {
        const distance = Math.sqrt(Math.pow(node.x - other.x, 2) + Math.pow(node.y - other.y, 2));
        return distance < 300 && distance > 0;
      });
      node.connections = nearby.slice(0, 1);
    });

    // Create data streams
    for (let i = 0; i < 6; i++) {
      dataStreams.push(new DataStream());
    }

    // Connect nearby cubes for signal transmission
    const connectCubes = () => {
      cubes.forEach(cube => {
        cube.connections = [];
        const nearby = cubes.filter(other => {
          if (other === cube) return false;
          
          const distance = Math.sqrt(
            Math.pow(cube.x - other.x, 2) +
            Math.pow(cube.y - other.y, 2) +
            Math.pow(cube.z - other.z, 2)
          );
          
          return distance < 800; // Connection range
        });
        
        // Connect to 1-3 nearby cubes
        const connectionCount = Math.min(nearby.length, 1 + Math.floor(Math.random() * 3));
        cube.connections = nearby.slice(0, connectionCount);
      });
    };

    connectCubes();

    // Animation loop
    const animate = () => {
      updateCursorInfluence();
      
      // Black background for test
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Render tech grid
      techGrid.update();
      techGrid.render(ctx);

      // Render data streams
      dataStreams.forEach(stream => {
        stream.update();
        stream.render(ctx);
      });

      // Render circuit nodes
      circuitNodes.forEach(node => {
        node.update();
        node.render(ctx);
      });

      // Sort and render 3D cubes
      cubes.sort((a, b) => b.z - a.z);
      cubes.forEach(cube => {
        cube.update();
        cube.render(ctx);
      });

      // Add subtle tech overlay
      ctx.save();
      ctx.globalAlpha = 0.05;
      const overlayGradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height)
      );
      overlayGradient.addColorStop(0, 'transparent');
      overlayGradient.addColorStop(1, theme === 'light' ? '#8b5cf6' : '#a855f7');
      ctx.fillStyle = overlayGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      animationId.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId.current) {
        cancelAnimationFrame(animationId.current);
      }
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};

export default MatrixBackground;