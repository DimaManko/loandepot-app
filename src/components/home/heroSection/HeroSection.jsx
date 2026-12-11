import { HeroHeader } from './HeroHeader';
import { HeroContent } from './HeroContent';
import { HeroSlider } from './HeroSlider';
import Loader from '../../ui/Loader';
import ErrorMessage from '../../ui/ErrorMessage';
import VideoModal from '../../ui/VideoModal';

import useModal from '../../../hooks/useModal';

import { useGetDataHeroSectionQuery } from '../../../store/services/api';

export function HeroSection() {
  const {
    isOpenModal: isVideoOpen,
    closeModal: closeVideo,
    openModal: openVideo,
  } = useModal(false);

  const {
    data: { content, exploreControl } = {},
    isLoading,
    isError,
  } = useGetDataHeroSectionQuery();

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return <ErrorMessage />;
  }

  return (
    <section className="flex h-screen min-h-screen w-full shrink-0 flex-col overflow-hidden lg:snap-start">
      <HeroHeader />

      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
        <HeroContent {...content} onOpenVideoModal={openVideo} />
        <HeroSlider />
        <VideoModal
          onCloseVideoModal={closeVideo}
          isOpen={isVideoOpen}
          videoUrl={content.videoUrl}
        />
      </div>
    </section>
  );
}
