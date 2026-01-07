import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { ProfileDto } from './dto/profile.dto';

@Injectable()
export class ProfilesService {
  private profiles = [
    {
      id: randomUUID(),
      name: 'Brianna Watts',
      description: `Looking for someone to merge with my heart. I’m a full-stack romantic who refactors my feelings until they pass all tests. Bonus points if you can debug my issues while we pair program over coffee. Let’s commit to something beautiful together.`,
    },
    {
      id: randomUUID(),
      name: 'Jasper Quinn',
      description: `Seeking a partner in crime to compile my heart. Must be comfortable with the terminal because I only speak fluent bash. Swipe right if you can appreciate a good kernel panic every now and then.`,
    },
    {
      id: randomUUID(),
      name: 'Leo Park',
      description: `You think you know VIM? Try Neovim. I'll make your modal dreams come true. Want to escape the matrix and explore the perfect keyboard shortcut for love?`,
    },
  ];

  findAll() {
    return this.profiles;
  }

  findOne(id: string) {
    return this.profiles.find((profile) => profile.id === id);
  }
  create(profile: ProfileDto) {
    this.profiles.push({ id: randomUUID(), ...profile });
    return this.profiles.at(-1);
  }

  update(id: string, updateProfileDto: ProfileDto) {
    const profile: ProfileDto | undefined = this.profiles.find(
      (profile) => profile.id === id,
    );
    if (profile) {
      profile.name = updateProfileDto.name;
      profile.description = updateProfileDto.description;
      return profile;
    }
    return {};
  }

  remove(id: string): void {
    const matchingProfileIndex = this.profiles.findIndex(
      (profile) => profile.id === id,
    );

    if (matchingProfileIndex > -1) {
      this.profiles.splice(matchingProfileIndex, 1);
    }
  }
}
