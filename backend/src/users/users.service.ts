import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

@Injectable()
export class UsersService {

  constructor(
    @InjectModel("User") private userModel: Model<any>
  ) {}

  async create(data: any) {

    const existing = await this.userModel.findOne({ email: data.email });

    if (existing) {
      throw new Error("Email already exists");
    }

    return this.userModel.create(data);
  }

  async findAll() {
    return this.userModel.find({
role:"customer"
})
  }

  async findOne(id: string) {
    return this.userModel.findById(id);
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email });
  }

  async update(id: string, data: any) {

return this.userModel.findByIdAndUpdate(
id,
data,
{ new: true }
)

}

}