import { Body, Controller, Post } from '@nestjs/common';
import { MembershipsService } from './memberships.service';
import { JoinCommunityDto } from './dto/join-community.dto';

@Controller('memberships')
export class MembershipsController {
  constructor(private readonly membershipsService: MembershipsService) {}

  @Post('join')
  join(@Body() dto: JoinCommunityDto) {
    return this.membershipsService.join(dto);
  }
}
