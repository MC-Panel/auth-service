import { Controller, Get } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AppController {

  @MessagePattern({cmd: 'auth.health'})
  /*@Get('health')*/
  health() {
    return {
      service: 'AUTH_SERVICE',
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}