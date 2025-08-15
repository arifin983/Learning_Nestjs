import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SongsModule } from './songs/songs.module';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { SongsController } from './songs/songs.controller';
import { DevConfigService } from './common/providers/DevConfigService';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Song } from './songs/song.entity';
import { User } from './users/user.entity';
import { Artist } from './artists/artist.entity';
import { Playlist } from './playLists/playList.entity';
import { PlayListModule } from './playLists/playLists.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ArtistsModule } from './artists/artists.module';
import { dataSourceOptions, typeOrmAsyncConfig } from 'db/data-source';
import { DataSource } from 'typeorm';
import { SeedModule } from './seed/seed.module';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';
import { validate } from 'env.validation';


const devConfig = { port: 3000 };
const proConfig = { port: 4000 };

@Module({
  imports: [
    //   TypeOrmModule.forRoot(
    //   //   {
    //   //  type: 'postgres',
    //   //  database:"spotify-clone",
    //   //  host:"localhost",
    //   //  port:5432,
    //   //  username:"postgres",
    //   //  password:"arifuddin@345",
    //   //  entities:[Song,Artist,User, Playlist],
    //   //  synchronize:true
    //   // }
    //   dataSourceOptions
    // )


    ConfigModule.forRoot({
      envFilePath: ['.env.development', '.env.production'],
      isGlobal: true,
      load: [configuration],
      validate: validate,
    }),
    TypeOrmModule.forRootAsync(typeOrmAsyncConfig),
    SongsModule,
    PlayListModule,
    AuthModule,
    UsersModule,
    ArtistsModule,
    SeedModule,
  ],
  controllers: [AppController],
  providers: [AppService,
    // {
    //   provide: DevConfigService,
    //   useClass: DevConfigService
    // },
    // {
    //   provide: "CONFIG",
    //   useFactory: () => {
    //     return process.env.NODE_ENV === "development" ? devConfig : proConfig;
    //   },
    // }
  ],
})
export class AppModule implements NestModule {
  constructor(private dataSource: DataSource) {
    console.log("dbName", dataSource.driver.database)
    //console.log("dataSource",dataSource.options)
    console.log("hello world how are you are you fine or not")
  }
  configure(consumer: MiddlewareConsumer) {
    //consumer.apply(LoggerMiddleware).forRoutes("songs")//first method or way to apply middleware 
    // consumer.apply(LoggerMiddleware).forRoutes({path:"songs",method:RequestMethod.POST})//second way to apply middleware
    consumer.apply(LoggerMiddleware).forRoutes(SongsController)// 3rd or another way to apply middleware
  }
}
