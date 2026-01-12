export class CreateMovieDto {
  title: string;
  image: string;
  publishYear: number;
}

export class UpdateMovieDto {
  title?: string;
  image?: string;
  publishYear?: number;
}
