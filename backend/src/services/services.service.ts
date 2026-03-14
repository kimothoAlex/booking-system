import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

@Injectable()
export class ServicesService {

  constructor(
    @InjectModel("Service") private serviceModel: Model<any>
  ) {}

  async create(data: any) {
    return this.serviceModel.create(data);
  }

  async findAll() {
    return this.serviceModel.find();
  }

  async findOne(id: string) {
    return this.serviceModel.findById(id);
  }

  async update(id: string, data: any) {
    return this.serviceModel.findByIdAndUpdate(id, data, {
      new: true,
    });
  }

  async remove(id: string) {
    return this.serviceModel.findByIdAndDelete(id);
  }

}