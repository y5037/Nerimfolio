import clsx from "clsx";
import ContentsContainer from "./ContentsContainer";
import MenuContainer from "./MenuContainer";
import { useState } from "react";

export default function DetailWrapper({ type }: { type: string }) {
  const [isActive, setIsActive] = useState("Overview");

  const isEngeneering = type === "production" || "frontend";

  return (
    <div
      className={clsx(
        "flex gap-16",
        "max-lg:gap-5",
        "max-md:flex-col",
        "max-xs500:gap-3",
        type === isEngeneering && "max-[530px]:mt-4",
      )}
    >
      <MenuContainer
        isActive={isActive}
        setIsActive={setIsActive}
        $frontend={type === isEngeneering}
      />
      <ContentsContainer
        isActive={isActive}
        $frontend={type === isEngeneering}
      />
    </div>
  );
}
