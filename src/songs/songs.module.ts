import { Module } from '@nestjs/common';
import { SongsService } from './songs.service';
import { SongsController } from './songs.controller';
import { connection } from 'src/common/constants/connection';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Song } from './song.entity';
import { Artist } from 'src/artists/artist.entity';


const MockSongsService = {
  findAll(){
    return [
  {
    "title": "hello",
    "artists": [
      "martin"
    ],
    "releasedDate": "2022-09-29",
    "duration": "02:34"
  },
  {
    "title": "hello",
    "artists": [
      "martin"
    ],
    "releasedDate": "2022-09-29",
    "duration": "02:34"
  },
  {
    "title": "hello",
    "artists": [
      "martin"
    ],
    "releasedDate": "2022-09-29",
    "duration": "02:34"
  },
  {
    "title": "hello",
    "artists": [
      "martin"
    ],
    "releasedDate": "2022-09-29",
    "duration": "02:34"
  },
  {
    "title": "hello",
    "artists": [
      "martin"
    ],
    "releasedDate": "2022-09-29",
    "duration": "02:34"
  }
]
  }
}

@Module({
  imports:[TypeOrmModule.forFeature([Song,Artist])],
  controllers: [SongsController],  // <-- Add this
  providers: [
   SongsService,
    // {
    //   provide:SongsService,
    //   useClass:SongsService
    // }
    // {
    //    provide:SongsService,
    //   useValue:MockSongsService
    // }
    // {
    //   provide:"CONNECTION",
    //   useValue:connection
    // }

  ],
})
export class SongsModule {}
