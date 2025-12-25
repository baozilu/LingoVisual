
export interface WordData {
  word: string;
  phonetic: string;
  translation: string;
  definition: string;
  exampleEn: string;
  exampleCn: string;
  imageUrl?: string;
  isGenerated?: boolean;
}

export interface AppState {
  words: WordData[];
  currentIndex: number;
  isFlipped: boolean;
  isLoading: boolean;
  searchQuery: string;
}
