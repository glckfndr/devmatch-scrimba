import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { ProfileDto } from './dto/profile.dto';
import { ProfilesService } from './profiles.service';
import type { UUID } from 'crypto';
import { ProfilesGuard } from './profiles.guard';

@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}
  // GET /profiles
  @Get()
  findAll() {
    return this.profilesService.findAll();
  }
  // GET /profiles/:id
  @Get(':id')
  findOne(@Param('id', new ParseUUIDPipe()) id: UUID) {
    return this.profilesService.findOne(id);
  }
  // POST /profiles
  @Post()
  create(@Body() profile: ProfileDto) {
    return this.profilesService.create(profile);
  }
  // PUT /profiles/:id
  @Put(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: UUID,
    @Body() updateProfileDto: ProfileDto,
  ) {
    return this.profilesService.update(id, updateProfileDto);
  }
  // DELETE /profiles/:id
  @Delete(':id')
  @UseGuards(ProfilesGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', new ParseUUIDPipe()) id: UUID) {
    this.profilesService.remove(id);
  }
}
