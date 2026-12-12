import { FrontendData } from "@/types/landing";
import clsx from "clsx";
import Image from "next/image";
import { Dispatch, SetStateAction } from "react";
import FixedBackgroundImg from "./FixedBackgroundImg";
import { frontendSectionButton } from "../styles";

export default function FixedContentTemplate({
  hoveredId,
  setHoveredId,
  project,
}: {
  hoveredId: number | null;
  setHoveredId: Dispatch<SetStateAction<number | null>>;
  project: FrontendData;
}) {
  const isHovered = hoveredId === project.id;

  const isTabCategory = project.category;
  const isBuiltFromScratch = isTabCategory === "built_from_scratch";

  return (
    <div
      className={clsx(
        "relative h-[400px] mb-20 group",
        "max-lg900:h-[670px] max-lg900:mb-0 max-lg900:last-of-type:h-[585px]",
        project.id === 2 && "lg900:h-[600px]",
        project.id === 5 && "lg900:h-[600px]",
      )}
      onMouseEnter={() => setHoveredId(project.id)}
      onMouseLeave={() => setHoveredId(null)}
    >
      <Image
        src={isHovered ? project.logoActiveImg : project.logoDefaultImg}
        alt="logo"
        width={120}
        height={100}
        className={clsx(
          "absolute top-3 left-4 max-h-[25px]",
          isBuiltFromScratch
            ? [
                (project.id === 2 || project.id === 4) &&
                  "lg900:right-0 lg900:left-auto max-lg900:left-0",
                project.id === 4 && "lg900:right-0",
                project.id === 5 && "left-auto",
              ]
            : [
                project.id === 1 && "!left-[-10px]",
                project.id === 2 &&
                  "lg900:right-0 lg900:left-auto max-lg900:left-0",
                project.id === 3 && "!left-[-30px]",
              ],
        )}
      />
      <FixedBackgroundImg id={project.id} thumbnailImg={project.thumbnailImg} />
      <div
        className={clsx(
          "flex flex-col w-[390px] absolute top-[60px] right-0 box-border px-[35px] py-5 bg-[rgba(255,255,255,.7)] shadow-gray text-black",
          "max-lg900:relative max-lg900:w-full max-lg900:top-[420px] max-lg900:text-white max-lg900:bg-inherit max-lg900:p-0",
          "max-xs500:w-auto",
          isBuiltFromScratch
            ? [
                (project.id === 2 || project.id === 4) && "right-auto left-0",
                (project.id === 3 || project.id === 5) &&
                  "top-auto bottom-[60px]",
              ]
            : [project.id === 2 && "right-auto left-0"],
        )}
      >
        <div
          className={clsx(
            "flex flex-wrap items-center gap-x-2 font-light text-[rgba(0,0,0,.7)]",
            "max-lg900:text-gray300",
          )}
        >
          {project.keyword.map((tag, idx) => (
            <p key={idx} className={clsx("underline underline-offset-2")}>
              #{tag}
            </p>
          ))}
        </div>
        <div className={clsx("flex-1")}>
          <p className={clsx("text-3xl font-semibold my-2")}>{project.title}</p>
          <p className={clsx("mt-4 mb-5")}>{project.description}</p>
        </div>
        <div className={clsx("flex items-center gap-4")}>
          <button
            className={frontendSectionButton}
            onClick={() => window.open(`/projects/frontend/${project.id}`)}
          >
            Explore
          </button>
          <button
            className={frontendSectionButton}
            onClick={() => window.open(project.diveInLink)}
          >
            Dive In
          </button>
          {project.githubLink && (
            <button
              onClick={() => window.open(project.githubLink)}
              className={clsx(
                "rounded",
                "max-lg900:bg-[rgba(255,255,255.3)] max-lg900:h-9 max-lg900:px-1 max-lg900:order-first",
              )}
            >
              <Image
                src="/images/common/customGithub.svg"
                alt="Github"
                width={30}
                height={30}
              />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
