'use client';

import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [pattern, setPattern] = useState('gradient');
  const [color1, setColor1] = useState('#667eea');
  const [color2, setColor2] = useState('#764ba2');
  const [resolution, setResolution] = useState('1920x1080');
  const canvasRef = useRef(null);

  useEffect(() => {
    generateWallpaper();
  }, [pattern, color1, color2, resolution]);

  const generateWallpaper = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const [width, height] = resolution.split('x').map(Number);
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');

    switch (pattern) {
      case 'gradient':
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, color1);
        gradient.addColorStop(1, color2);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        break;

      case 'radial':
        const radialGradient = ctx.createRadialGradient(
          width / 2, height / 2, 0,
          width / 2, height / 2, Math.max(width, height) / 2
        );
        radialGradient.addColorStop(0, color1);
        radialGradient.addColorStop(1, color2);
        ctx.fillStyle = radialGradient;
        ctx.fillRect(0, 0, width, height);
        break;

      case 'geometric':
        ctx.fillStyle = color1;
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = color2;
        const size = 100;
        for (let y = 0; y < height; y += size) {
          for (let x = 0; x < width; x += size) {
            if ((x / size + y / size) % 2 === 0) {
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(x + size, y);
              ctx.lineTo(x + size, y + size);
              ctx.closePath();
              ctx.fill();
            }
          }
        }
        break;

      case 'waves':
        ctx.fillStyle = color1;
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = color2;
        for (let i = 0; i < height; i += 2) {
          const wave = Math.sin((i / height) * Math.PI * 4) * 100;
          ctx.fillRect(0, i, width + wave, 2);
        }
        break;

      case 'circles':
        ctx.fillStyle = color1;
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = color2;
        const spacing = 150;
        for (let y = -spacing; y < height + spacing; y += spacing) {
          for (let x = -spacing; x < width + spacing; x += spacing) {
            ctx.beginPath();
            ctx.arc(x, y, 60, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        break;

      case 'stripes':
        const stripeWidth = 80;
        for (let x = 0; x < width; x += stripeWidth * 2) {
          ctx.fillStyle = color1;
          ctx.fillRect(x, 0, stripeWidth, height);
          ctx.fillStyle = color2;
          ctx.fillRect(x + stripeWidth, 0, stripeWidth, height);
        }
        break;
    }
  };

  const downloadWallpaper = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = `wallpaper-${resolution}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: 'white',
          fontSize: '48px',
          marginBottom: '40px',
          textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
        }}>
          Wallpaper Generator
        </h1>

        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '30px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          marginBottom: '30px'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            marginBottom: '30px'
          }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>
                Pattern
              </label>
              <select
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '2px solid #e0e0e0',
                  fontSize: '16px',
                  cursor: 'pointer'
                }}
              >
                <option value="gradient">Linear Gradient</option>
                <option value="radial">Radial Gradient</option>
                <option value="geometric">Geometric</option>
                <option value="waves">Waves</option>
                <option value="circles">Circles</option>
                <option value="stripes">Stripes</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>
                Color 1
              </label>
              <input
                type="color"
                value={color1}
                onChange={(e) => setColor1(e.target.value)}
                style={{
                  width: '100%',
                  height: '48px',
                  borderRadius: '8px',
                  border: '2px solid #e0e0e0',
                  cursor: 'pointer'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>
                Color 2
              </label>
              <input
                type="color"
                value={color2}
                onChange={(e) => setColor2(e.target.value)}
                style={{
                  width: '100%',
                  height: '48px',
                  borderRadius: '8px',
                  border: '2px solid #e0e0e0',
                  cursor: 'pointer'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>
                Resolution
              </label>
              <select
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '2px solid #e0e0e0',
                  fontSize: '16px',
                  cursor: 'pointer'
                }}
              >
                <option value="1920x1080">1920x1080 (Full HD)</option>
                <option value="2560x1440">2560x1440 (2K)</option>
                <option value="3840x2160">3840x2160 (4K)</option>
                <option value="1440x900">1440x900</option>
                <option value="1366x768">1366x768</option>
                <option value="1080x1920">1080x1920 (Mobile)</option>
              </select>
            </div>
          </div>

          <button
            onClick={downloadWallpaper}
            style={{
              width: '100%',
              padding: '16px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'transform 0.2s',
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            Download Wallpaper
          </button>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '20px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          overflow: 'hidden'
        }}>
          <h2 style={{ marginTop: 0, marginBottom: '20px', color: '#333' }}>Preview</h2>
          <div style={{
            width: '100%',
            maxHeight: '600px',
            overflow: 'auto',
            border: '2px solid #e0e0e0',
            borderRadius: '8px'
          }}>
            <canvas
              ref={canvasRef}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block'
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
