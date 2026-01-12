import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from './movie.entity';
import { CreateMovieDto, UpdateMovieDto } from './movies.dto';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private moviesRepository: Repository<Movie>,
  ) {}

  async create(createMovieDto: CreateMovieDto, userId: string): Promise<Movie> {
    const movie = this.moviesRepository.create({
      ...createMovieDto,
      userId,
    });
    return await this.moviesRepository.save(movie);
  }

  async findAll(userId: string): Promise<Movie[]> {
    return await this.moviesRepository.find({
      where: { userId },
    });
  }

  async findOne(id: string, userId: string): Promise<Movie> {
    const movie = await this.moviesRepository.findOne({
      where: { id, userId },
    });

    if (!movie) {
      throw new NotFoundException(`Movie with id ${id} not found`);
    }

    return movie;
  }

  async update(
    id: string,
    updateMovieDto: UpdateMovieDto,
    userId: string,
  ): Promise<Movie> {
    const movie = await this.findOne(id, userId);

    if (movie.userId !== userId) {
      throw new ForbiddenException('You can only update your own movies');
    }

    Object.assign(movie, updateMovieDto);
    return await this.moviesRepository.save(movie);
  }

  async remove(id: string, userId: string): Promise<void> {
    const movie = await this.findOne(id, userId);

    if (movie.userId !== userId) {
      throw new ForbiddenException('You can only delete your own movies');
    }

    await this.moviesRepository.remove(movie);
  }
}
