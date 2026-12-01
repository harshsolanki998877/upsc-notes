export type Subject = "polity" | "economy" | "currentAffairs" | "modernHistory" | "ancientHistory" | "medievalHistory" | "environment" | "internationalRelations";
export type Note = { id: string; text: string; hidden: boolean; createdAt: string };
export type ChapterNote = { text: string; drawing: string; hidden: boolean; updatedAt: string };
export type SubjectState = {
  chapterRevisions: Record<number, boolean[]>;
  chapterNotes: Record<number, ChapterNote>;
  target: number;
  revisionNotes: Note[];
  quickNotesHidden: boolean;
  revisions: number[];
  checklist: boolean[];
};
export type Database = Record<Subject, SubjectState>;
export type Group = { name: string; start: number; end: number };
export type SubjectContent = { title: string; shortTitle: string; description: string; chapters: string[]; groups: Group[]; topics: string[][] };
export type ChapterNotePatch = Partial<ChapterNote>;
