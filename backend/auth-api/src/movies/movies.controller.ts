import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { JwtGuard } from '../auth/jwt.guard';
import { MoviesService } from './movies.service';
import { CreateMovieDto, UpdateMovieDto } from './movies.dto';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post()
  @UseGuards(JwtGuard)
  async create(@Body() createMovieDto: CreateMovieDto, @Request() req) {
    return await this.moviesService.create(createMovieDto, req.user.id);
  }

  @Get()
  @UseGuards(JwtGuard)
  async findAll(@Request() req) {
    return await this.moviesService.findAll(req.user.id);
  }

  @Get(':id')
  @UseGuards(JwtGuard)
  async findOne(@Param('id') id: string, @Request() req) {
    return await this.moviesService.findOne(id, req.user.id);
  }

  @Patch(':id')
  @UseGuards(JwtGuard)
  async update(
    @Param('id') id: string,
    @Body() updateMovieDto: UpdateMovieDto,
    @Request() req,
  ) {
    return await this.moviesService.update(id, updateMovieDto, req.user.id);
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  async remove(@Param('id') id: string, @Request() req) {
    await this.moviesService.remove(id, req.user.id);
    return { message: 'Movie deleted successfully' };
  }
}
