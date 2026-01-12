import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { MoviesService } from './movies.service';
import { MoviesController } from './movies.controller';
import { Movie } from './movie.entity';
import { JwtGuard } from '../auth/jwt.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([Movie]),
    JwtModule.register({
      secret: 'your-secret-key',
      signOptions: { expiresIn: '24h' },
    }),
  ],
  controllers: [MoviesController],
  providers: [MoviesService, JwtGuard],
  exports: [MoviesService],
})
export class MoviesModule {}
