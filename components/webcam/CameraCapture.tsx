'use client';

import { useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Button } from '@/components/ui/button'; // shadcn button

const CameraCapture = () => {
  const webcamRef = useRef<Webcam>(null);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      console.log('Photo captured:', imageSrc);
      // you can upload or store the base64
    }
  }, [webcamRef]);

  return (
    <div className="flex flex-col gap-4 items-center">
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        className="rounded-lg border"
      />
      <Button onClick={capture} className="cursor-pointer">
        Take Photo
      </Button>
    </div>
  );
};

export { CameraCapture };
