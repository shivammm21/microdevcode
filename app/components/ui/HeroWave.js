"use client";
import React, { useEffect, useRef } from 'react';
import styles from './HeroWave.module.css';

const HeroWave = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width, height, imageData, data;
        const SCALE = 2; // High DPI support

        const resizeCanvas = () => {
            // Use parent container dimensions if available, else window
            const parent = canvas.parentElement;
            if (parent) {
                canvas.width = parent.clientWidth;
                canvas.height = parent.clientHeight;
            } else {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            }

            width = Math.floor(canvas.width / SCALE);
            height = Math.floor(canvas.height / SCALE);

            // Safety check for zero dimensions
            if (width <= 0 || height <= 0) return;

            imageData = ctx.createImageData(width, height);
            data = imageData.data;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        // If dimensions are zero (e.g. unmounted or hidden), stop
        if (!width || !height) return;

        const startTime = Date.now();

        const SIN_TABLE = new Float32Array(1024);
        const COS_TABLE = new Float32Array(1024);
        for (let i = 0; i < 1024; i++) {
            const angle = (i / 1024) * Math.PI * 2;
            SIN_TABLE[i] = Math.sin(angle);
            COS_TABLE[i] = Math.cos(angle);
        }

        const fastSin = (x) => {
            const index = Math.floor(((x % (Math.PI * 2)) / (Math.PI * 2)) * 1024) & 1023;
            return SIN_TABLE[index];
        };

        const fastCos = (x) => {
            const index = Math.floor(((x % (Math.PI * 2)) / (Math.PI * 2)) * 1024) & 1023;
            return COS_TABLE[index];
        };

        let animationFrameId;

        const render = () => {
            const time = (Date.now() - startTime) * 0.001;

            // Safety check inside loop
            if (!width || !height) return;

            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    const u_x = (2 * x - width) / height;
                    const u_y = (2 * y - height) / height;

                    let a = 0;
                    let d = 0;

                    // Reduced iterations for performance if needed, but 4 is fine
                    for (let i = 0; i < 4; i++) {
                        a += fastCos(i - d + time * 0.5 - a * u_x);
                        d += fastSin(i * u_y + a);
                    }

                    const wave = (fastSin(a) + fastCos(d)) * 0.5;
                    const intensity = 0.3 + 0.4 * wave;
                    const baseVal = 0.1 + 0.15 * fastCos(u_x + u_y + time * 0.3);
                    const blueAccent = 0.2 * fastSin(a * 1.5 + time * 0.2);
                    const purpleAccent = 0.15 * fastCos(d * 2 + time * 0.1);

                    // Adjusted colors to match theme (Deep charcoal base, Cyan/Blue accents)
                    // Original: R(purple), G(blue), B(blue+purple)
                    // Theme: #0E0E11 (Bg) -> #4CC9F0 (Accent)

                    const r = Math.max(0, Math.min(1, baseVal + purpleAccent * 0.8)) * intensity;
                    const g = Math.max(0, Math.min(1, baseVal + blueAccent * 0.6)) * intensity;
                    const b = Math.max(0, Math.min(1, baseVal + blueAccent * 1.2 + purpleAccent * 0.4)) * intensity;

                    const index = (y * width + x) * 4;
                    data[index] = r * 255;
                    data[index + 1] = g * 255;
                    data[index + 2] = b * 255;
                    data[index + 3] = 255;
                }
            }

            ctx.putImageData(imageData, 0, 0);
            if (SCALE > 1) {
                ctx.imageSmoothingEnabled = false;
                ctx.drawImage(canvas, 0, 0, width, height, 0, 0, canvas.width, canvas.height);
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className={styles.canvas} />;
};

export default HeroWave;
