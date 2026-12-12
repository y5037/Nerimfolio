export type BaseProjectData = {
  id: number;
  thumbnailImg: string;
  keyword: string[];
  title: string;
  description: string;
  diveInLink: string;
  githubLink?: string;
};

export type FrontendCategory = "live_products" | "built_from_scratch";

export type FrontendData = BaseProjectData & {
  logoDefaultImg: string;
  logoActiveImg: string;
  category: FrontendCategory;
};

export type PublishingData = BaseProjectData & {
  logoImg: string;
};
