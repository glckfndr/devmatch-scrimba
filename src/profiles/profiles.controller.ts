import { Controller, Get, Query, Param, Post, Body, Put } from '@nestjs/common';
import { ProfileDto } from './dto/profile.dto';

@Controller('profiles')
export class ProfilesController {
  // GET /profiles
  @Get()
  findAll(@Query('location') location: string) {
    return [{ location }];
  }
  // GET /profiles/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return { id };
  }
  // POST /profiles
  @Post()
  create(@Body() body: ProfileDto) {
    return { name: body.name, description: body.description };
  }
  // PUT /profiles/:id
  @Put(':id')
  update(@Param('id') id: string, @Body() updateProfileDto: ProfileDto) {
    return { id, ...updateProfileDto };
  }
  // DELETE /profiles/:id
}
