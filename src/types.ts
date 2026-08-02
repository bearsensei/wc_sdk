export type DocStatus = "preview" | "available";

export type DocBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string; language?: string; title?: string }
  | { type: "note"; text: string; title?: string }
  | { type: "table"; columns: string[]; rows: string[][] }
  | {
      type: "links";
      items: { label: string; route: string; description?: string }[];
    };

export interface DocSection {
  id: string;
  title: string;
  blocks: DocBlock[];
}

export interface DocPage {
  groupId: string;
  slug: string;
  label: string;
  title: string;
  description: string;
  status: DocStatus;
  estimatedTime?: string;
  prerequisites?: string[];
  sections: DocSection[];
}

export interface DocGroup {
  id: string;
  label: string;
  pages: DocPage[];
}
