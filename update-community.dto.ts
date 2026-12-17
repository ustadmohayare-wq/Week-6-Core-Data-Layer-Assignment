import { IsIn, IsOptional, IsString, Length, MaxLength } from 'class-validator';

export class UpdateCommunityDto {
  @IsOptional()
  @IsString()
  @Length(3, 80)
  name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsOptional()
  @IsIn(['estate', 'school', 'cooperative', 'other'])
  type?: string;
}
