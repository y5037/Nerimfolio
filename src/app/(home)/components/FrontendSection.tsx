"use client";

import clsx from "clsx";
import TitleContainer from "./sectionTitle/TitleContainer";
import React, { useState } from "react";
import {
  builtFromScratchProject,
  liveProductsProject,
} from "@/data/home/frontend";
import ProjectCategoryToggle, {
  FRONTEND_CATEGORIES,
} from "./ProjectCategoryToggle";
import { FrontendCategory } from "@/types/landing";
import FixedContentTemplate from "./FixedContentTemplate";

const categoryCounts = Object.fromEntries(
  FRONTEND_CATEGORIES.map((category) => [
    category,
    builtFromScratchProject.filter((p) => p.category === category).length,
  ]),
) as Record<FrontendCategory, number>;

export default function FrontendSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [tabButton, setTabButton] = useState<FrontendCategory>("live_products");

  const visibleProjects =
    tabButton === "live_products"
      ? liveProductsProject.filter((item) => item.category === tabButton)
      : builtFromScratchProject.filter((item) => item.category === tabButton);

  return (
    <>
      <TitleContainer id="ThingsIBuilt" />
      <div
        className={clsx(
          "flex justify-center -mt-16 mb-20 px-10",
          "max-md:px-6 max-lg900:mb-12",
        )}
      >
        <ProjectCategoryToggle
          value={tabButton}
          onChangeAction={setTabButton}
          counts={categoryCounts}
        />
      </div>
      <div
        className={clsx(
          "mx-auto w-[970px]",
          "max-lg:w-[900px] max-lg900:w-auto max-lg900:px-10 max-lg900:overflow-visible",
          "max-lg1050:w-[800px]",
          "max-md:px-6",
        )}
      >
        {visibleProjects.map((item) => {
          return (
            <FixedContentTemplate
              key={item.id}
              hoveredId={hoveredId}
              setHoveredId={setHoveredId}
              project={item}
            />
          );
        })}
      </div>
    </>
  );
}
