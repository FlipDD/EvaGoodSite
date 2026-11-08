export interface ArtPiece {
  id: number;
  title: string;
  medium: string;
  dimensions: string;
  year: string;
  imageWidth: number;
  imageHeight: number;
  /** Path under /public, e.g. "/images/art/my-piece.png" */
  image: string;
}

export interface ArtData {
  pieces: ArtPiece[];
}
