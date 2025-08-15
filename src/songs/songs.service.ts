import { Injectable, Scope } from '@nestjs/common';
import { DeleteResult, Repository, UpdateResult } from 'typeorm';
import { Song } from './song.entity';
import { CreateSongDTO } from './dto/create-song-dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateSongDto } from './dto/update-song-dto';
import { IPaginationOptions, paginate, Pagination } from 'nestjs-typeorm-paginate';
import { Artist } from 'src/artists/artist.entity';


@Injectable({
    scope: Scope.TRANSIENT
})
export class SongsService {

    constructor(
        @InjectRepository(Song) // ✅ Required for TypeORM repos
        private songsRepository: Repository<Song>,
        @InjectRepository(Artist)
        private artistsRepository: Repository<Artist>,
    ) { }

    //local db 
    //local array
    private readonly songs: any[] = [];

    // create(song){

    //     //Save the song in the database
    //     this.songs.push(song)
    //     return this.songs
    // }

    async create(songDTO: CreateSongDTO): Promise<Song> {
        const song = new Song()
        song.title = songDTO.title;
        song.artists = songDTO.artists;
        song.duration = songDTO.duration;
        song.lyrics = songDTO.lyrics;
        song.releasedDate = songDTO.releasedDate;

        console.log("artistsFromDTO",songDTO.artists);

        // find all the artits on the based on ids
        const artists = await this.artistsRepository.findByIds(songDTO.artists);
        console.log("artists@@@@",artists);
        //set the relation with artist and songs
        song.artists = artists;




        return this.songsRepository.save(song)

    }

    findAll = (): Promise<Song[]> => {
        //fetch the songs from the db

        //let errors come while fetching the data from the db
        //throw new Error("Error in the DB while fetching the records");
        // return this.songs
        return this.songsRepository.find()
    };

    findOne = (id: number): Promise<Song | null> => {
        return this.songsRepository.findOneBy({ id })
    }

    remove = (id: number): Promise<DeleteResult> => {
        return this.songsRepository.delete(id)
    }

    update = (id: number, recodeToUpdate: UpdateSongDto)
        : Promise<UpdateResult> => {
        return this.songsRepository.update(id, recodeToUpdate)
    }

    paginate(options: IPaginationOptions): Promise<Pagination<Song>> {
        const queryBuilder = this.songsRepository.createQueryBuilder('c');
        queryBuilder.orderBy('c.releasedDate', 'DESC');

        return paginate<Song>(queryBuilder, options);
    }

}
