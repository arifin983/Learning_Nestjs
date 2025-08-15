import { Controller, Get, Put, Delete, Post, Body, HttpException, HttpStatus, Param, ParseIntPipe, Inject, Scope, Query, DefaultValuePipe, UseGuards, Request } from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDTO } from './dto/create-song-dto';
//import type { Connection } from 'src/common/constants/connection';
import { Song } from './song.entity';
import { DeleteResult, UpdateResult } from 'typeorm';
import { UpdateSongDto } from './dto/update-song-dto';
import { Pagination } from 'nestjs-typeorm-paginate';
import { ArtistJwtGuard } from 'src/auth/artists-jwt-guard';



@Controller({
  path: 'songs',
  scope: Scope.REQUEST
})
export class SongsController {
  constructor(
    private songsService: SongsService,
    // @Inject("CONNECTION")
    // private connection:Connection,

  ) {
    // console.log("CONNECTION STRING",this.connection)
  }
  // @Get()
  // findAll(): Promise<Song[]> {
  //   try {
  //     return this.songsService.findAll();
  //   } catch (error) {
  //     //console.log(error)
  //     throw new HttpException("server errorrrrr", HttpStatus.INTERNAL_SERVER_ERROR,
  //       {
  //         cause: error
  //       }
  //     )
  //   }
  // }

  @Get()
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe)
    page = 1,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe)
    limit = 10,
  ): Promise<Pagination<Song>> {
    limit = limit > 100 ? 100 : limit;
    return this.songsService.paginate({
      page,
      limit,
    });
  }


  @Get(':id')
  findOne(
    @Param("id",
      //ParseIntPipe
      //Or
      new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }))
    id: number
  ): Promise<Song | null> {

    // return `Get the Song with this id ${id} and the type of id is ${typeof id} `
    return this.songsService.findOne(id)
  }
  @Put(":id")
  updateSong(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateSongDTO: UpdateSongDto
  ): Promise<UpdateResult> {
    return this.songsService.update(id, updateSongDTO)
  }

  @Delete(":id")
  deleteSong(
    @Param("id", ParseIntPipe)
    id: number
  ): Promise<DeleteResult> {
    return this.songsService.remove(id)
  }
  @Post()
  @UseGuards(ArtistJwtGuard)
  creteSong(
    @Body() createSongDTO: CreateSongDTO,
    @Request()
    request,
  ): Promise<Song> {
    console.log('request.user:####### ', request.user,"#########");
    return this.songsService.create(createSongDTO)
  }



}
