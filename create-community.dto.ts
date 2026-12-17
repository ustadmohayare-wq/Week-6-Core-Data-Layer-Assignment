import { IsIn, IsOptional, IsString, Length, MaxLength } from 'class-validator';

export class CreateCommunityDto {
  @IsString()
  @Length(3, 80)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsIn(['estate', 'school', 'cooperative', 'other'])
  type: string;
}
