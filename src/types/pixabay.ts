// Лише ті поля відповіді Pixabay, які використовує застосунок
export interface PixabayImage {
  webformatURL: string;
  largeImageURL: string;
  tags: string;
}

export interface PixabayResponse {
  total: number;
  totalHits: number;
  hits: PixabayImage[];
}
