import { Body, Controller, Post } from '@nestjs/common';
import { PlayListsService } from './playLists.service';
import { CreatePlayListDto } from './dto/create-playList.dto';
import { Playlist } from './playList.entity';


@Controller('playlists')
export class PlayListsController {
  constructor(private playListService: PlayListsService) {}
  @Post()
  create(
    @Body()
    playlistDTO: CreatePlayListDto,
  ): Promise<Playlist> {
    return this.playListService.create(playlistDTO);
  }
}