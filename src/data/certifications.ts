import certificationsJson from "./certifications.json";

export type Certification = {
  name: string;
  issuer: string;
  date: string; // YYYY-MM
  credentialUrl?: string;
  image: string;
  thumbnail?: string;
  category: "AI" | "Fintech" | "Data" | "Product" | "Cloud";
};

export const certifications: Certification[] = certificationsJson as Certification[];
