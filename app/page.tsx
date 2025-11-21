import OverlaySpinner from "@/components/layout/spinner/OverlaySpinner";
import { VideoGallery } from "@/components/molecules/gallery/video-gallery";

export default function Home() {

  return (
    <div>
      <OverlaySpinner open={false} label="Loading content" />
     <VideoGallery />
    </div>
  );
}
