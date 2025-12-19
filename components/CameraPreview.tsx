
import React, { useEffect, useRef, useState } from 'react';
import { MirrorType } from '../types';
import { MIRROR_CONFIGS } from '../constants';

interface CameraPreviewProps {
  mirrorType: MirrorType;
  onCapture: (base64: string) => void;
  isCapturing: boolean;
  customFilterOverride?: string;
}

const CameraPreview: React.FC<CameraPreviewProps> = ({ 
  mirrorType, 
  onCapture, 
  isCapturing,
  customFilterOverride 
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1024 }, height: { ideal: 1024 } },
          audio: false
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        setError("Allow camera access to gaze into history.");
        console.error(err);
      }
    };

    startCamera();

    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  useEffect(() => {
    if (isCapturing && videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      if (context) {
        const size = Math.min(video.videoWidth, video.videoHeight);
        const startX = (video.videoWidth - size) / 2;
        const startY = (video.videoHeight - size) / 2;
        
        canvas.width = 512;
        canvas.height = 512;
        context.drawImage(video, startX, startY, size, size, 0, 0, 512, 512);
        
        const base64 = canvas.toDataURL('image/jpeg', 0.8).split(',')[1];
        onCapture(base64);
      }
    }
  }, [isCapturing, onCapture]);

  const config = MIRROR_CONFIGS[mirrorType];
  const activeFilter = (mirrorType === MirrorType.CUSTOM && customFilterOverride) 
    ? customFilterOverride 
    : config.cssFilter;

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      {error ? (
        <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-amber-200/60 cinzel">
          <p>{error}</p>
        </div>
      ) : (
        <>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="gpu-accel w-[112%] h-[112%] -left-[6%] -top-[6%] relative object-cover transition-[filter] duration-300 ease-in-out"
            style={{ 
              filter: `${activeFilter} ${config.displacementFilter}`,
              animation: 'liquid-flow 12s ease-in-out infinite'
            }}
          />
          {/* Surface Tension Overlay - Adds more depth to the flow */}
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-20"
            style={{ 
              filter: config.displacementFilter,
              background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 60%)' 
            }}
          />
        </>
      )}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default CameraPreview;
