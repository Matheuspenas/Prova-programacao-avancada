import {
  Controller,
  Get,
  Body,
  Post,
  Put,
  Delete,
  Query,
} from '@nestjs/common';

import { FilmeService } from './filme.service';
import { FilmeDto } from './filme.dto';

@Controller('filme')
export class FilmeController {
     constructor(private filmeService: FilmeService) {}
  @Post('create_user')
  create(@Body() userDto: FilmeDto) {
    return this.filmeService.create(userDto);
  }
  @Get('find_all')
  findAll() {
    return this.filmeService.findAll();
  }
  @Get('find_by_name')
  findByName(@Query('name') name: string) {
    return this.filmeService.findByName(name);
  }
  @Put('update_user')
  update(@Body() userDto: FilmeDto) {
    return this.filmeService.update(userDto);
  }
  @Delete('delete_user')
  delete(@Query('id') id: number) {
    return this.filmeService.delete(Number(id));
  }
}
