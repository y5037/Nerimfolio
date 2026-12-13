import clsx from "clsx";
import CustomVideoPlayer from "../frontend/components/CustomVideoPlayer";
import { useScrollOpacity } from "@/hooks/useScrollOpacity";
import Thumbnail from "../publishing/components/Thumbnail";

export default function MediaContainer({ type }: { type: string }) {
  const { opacity } = useScrollOpacity();

  const isEngeneering = type === "production" || "frontend";

  return (
    <div className={clsx("transition-opacity ease-in-out")} style={{ opacity }}>
      <div
        className={clsx(
          "aspect-video",
          type !== isEngeneering && "relative rounded-lg overflow-hidden",
        )}
      >
        {type === isEngeneering ? <CustomVideoPlayer /> : <Thumbnail />}
      </div>
    </div>
  );
}
