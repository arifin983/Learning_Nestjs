import { Inject, Injectable } from '@nestjs/common';
import { DevConfigService } from './common/providers/DevConfigService';

@Injectable()
export class AppService {
  // constructor(private devConfigService:DevConfigService,
  //   @Inject("CONFIG")
  //   private config:{port:string},
  // ){}
  // getHello(): string {
  //   return `Hello i am learning Nestjs fundamental and this is the DB HOST ${this.devConfigService.getDBHOST()} and PORT=${this.config.port}`;
  // }
   getHello(): string {
    return 'Hello I am learning Nest.js Fundamentals';
  }
}
