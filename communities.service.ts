import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Community } from './schemas/community.schema';
import { CreateCommunityDto } from './dto/create-community.dto';
import { UpdateCommunityDto } from './dto/update-community.dto';
import { Membership } from '../memberships/schemas/membership.schema';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectModel(Community.name)
    private readonly communityModel: Model<Community>,
    @InjectModel(Membership.name)
    private readonly membershipModel: Model<Membership>,
  ) {}

  private makeSlug(name: string): string {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  async create(dto: CreateCommunityDto) {
    try {
      return await this.communityModel.create({
        ...dto,
        slug: this.makeSlug(dto.name),
      });
    } catch (error: any) {
      if (error?.code === 11000) {
        throw new ConflictException('A community with this name/slug already exists.');
      }
      throw error;
    }
  }

  findAll(page = 1, limit = 10) {
    const safePage = Math.max(1, page);
    const safeLimit = Math.min(100, Math.max(1, limit));
    return this.communityModel
      .find()
      .sort({ createdAt: -1 })
      .skip((safePage - 1) * safeLimit)
      .limit(safeLimit)
      .lean();
  }

  async findOne(id: string) {
    const community = await this.communityModel.findById(id).lean();
    if (!community) throw new NotFoundException('Community not found.');
    return community;
  }

  async update(id: string, dto: UpdateCommunityDto) {
    const changes: any = { ...dto };
    if (dto.name) changes.slug = this.makeSlug(dto.name);

    try {
      const community = await this.communityModel
        .findByIdAndUpdate(id, changes, { new: true, runValidators: true })
        .lean();
      if (!community) throw new NotFoundException('Community not found.');
      return community;
    } catch (error: any) {
      if (error?.code === 11000) {
        throw new ConflictException('A community with this name/slug already exists.');
      }
      throw error;
    }
  }

  async remove(id: string) {
    const community = await this.communityModel.findByIdAndDelete(id).lean();
    if (!community) throw new NotFoundException('Community not found.');
    await this.membershipModel.deleteMany({ community: id });
    return { message: 'Community deleted successfully.' };
  }

  async getMembers(id: string) {
    await this.findOne(id);
    return this.membershipModel
      .find({ community: id })
      .populate('user', 'displayName email')
      .sort({ createdAt: -1 })
      .lean();
  }
}
