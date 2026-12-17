import { IsIn, IsMongoId, IsOptional } from 'class-validator';

export class JoinCommunityDto {
  @IsMongoId()
  userId: string;

  @IsMongoId()
  communityId: string;

  @IsOptional()
  @IsIn(['member', 'admin'])
  role?: string;
}
