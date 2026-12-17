import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Membership } from './schemas/membership.schema';
import { JoinCommunityDto } from './dto/join-community.dto';
import { User } from '../users/schemas/user.schema';
import { Community } from '../communities/schemas/community.schema';

@Injectable()
export class MembershipsService {
  constructor(
    @InjectModel(Membership.name)
    private readonly membershipModel: Model<Membership>,
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
    @InjectModel(Community.name)
    private readonly communityModel: Model<Community>,
  ) {}

  async join(dto: JoinCommunityDto) {
    const userId = new Types.ObjectId(dto.userId);
    const communityId = new Types.ObjectId(dto.communityId);

    const [user, community] = await Promise.all([
      this.userModel.exists({ _id: userId }),
      this.communityModel.exists({ _id: communityId }),
    ]);

    if (!user) throw new NotFoundException('User not found.');
    if (!community) throw new NotFoundException('Community not found.');

    try {
      return await this.membershipModel.create({
        user: userId,
        community: communityId,
        role: dto.role ?? 'member',
      });
    } catch (error: any) {
      if (error?.code === 11000) {
        throw new ConflictException('This user has already joined this community.');
      }
      throw error;
    }
  }
}
