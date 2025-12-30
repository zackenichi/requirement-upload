import { CameraCapture } from '@/components/webcam';
// import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-16 px-16 bg-white dark:bg-black">
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="max-w-md text-3xl text-center font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            We need your full body image
          </h1>
          <div className="max-w-md">
            <CameraCapture />
          </div>
        </div>
      </main>
    </div>
  );
}
