import { Controller, Get, Post, Delete, Put, Patch } from '@nestjs/common';

@Controller('premier') // préfixe de route
export class PremierController {

  @Get()
  getMethod() {
    console.log('GET called');
    return 'GET';
  }

  @Post()
  postMethod() {
    console.log('POST called');
    return 'POST';
  }

  @Delete()
  deleteMethod() {
    console.log('DELETE called');
    return 'DELETE';
  }

  @Put()
  putMethod() {
    console.log('PUT called');
    return 'PUT';
  }

  @Patch()
  patchMethod() {
    console.log('PATCH called');
    return 'PATCH';
  }
}
