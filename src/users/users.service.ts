import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel('User') private readonly userModel: any) {}
  // Service methods would go here
  createUser(createUserDto: CreateUserDto) {
    console.log(createUserDto);

    const createdUser = new this.userModel(createUserDto);
    return createdUser.save();
  }

  findByEmail(email: string) {
    return this.userModel.findOne({ email }).exec();
  }
}
