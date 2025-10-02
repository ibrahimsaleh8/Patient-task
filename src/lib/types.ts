export type Section = {
  heading: string;
  text: string;
  citations: string[];
};

export type Lineage = {
  createdAt: string;
  sourcesCount: number;
};

export type PatientEducationResult = {
  title: string;
  sections: Section[];
  lineage: Lineage;
};
