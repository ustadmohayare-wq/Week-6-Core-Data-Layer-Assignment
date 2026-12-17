import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private readonly userModel: Model<User>) {}

  async create(dto: CreateUserDto) {
    try {
      return await this.userModel.create(dto);
    } catch (error: any) {
      if (error?.code === 11000) {
        throw new ConflictException('A user with this email already exists.');
      }
      throw error;
    }
  }

  findAll() {
    return this.userModel.find().sort({ createdAt: -1 }).lean();
  }

  async findById(id: string) {
    const user = await this.userModel.findById(id).lean();
    if (!user) throw new NotFoundException('User not found.');
    return user;
  }
}
