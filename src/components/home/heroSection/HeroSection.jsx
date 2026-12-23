import { HeroHeader } from '@/components/home/heroSection/HeroHeader';
import { HeroContent } from '@/components/home/heroSection/HeroContent';
import { HeroSlider } from '@/components/home/heroSection/HeroSlider';
import Loader from '@/components/ui/Loader';
import ErrorMessage from '@/components/ui/ErrorMessage';
import VideoModal from '@/components/ui/VideoModal';

import useModal from '@/hooks/useModal';

export function HeroSection({ content, video, isLoading, isError }) {
  const {
    isOpenModal: isVideoOpen,
    closeModal: closeVideo,
    openModal: openVideo,
  } = useModal(false);

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return <ErrorMessage />;
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="flex h-auto min-h-0 w-full shrink-0 flex-col overflow-x-hidden lg:h-screen lg:min-h-screen lg:overflow-hidden"
    >
      <HeroHeader />

      <div className="relative flex flex-col max-lg:overflow-visible lg:min-h-0 lg:flex-1 lg:overflow-hidden">
        <HeroContent {...content} onOpenVideoModal={openVideo} />
        <HeroSlider />
        <VideoModal onCloseVideoModal={closeVideo} isOpen={isVideoOpen} videoUrl={video.videoUrl} />
      </div>
    </section>
  );
}
