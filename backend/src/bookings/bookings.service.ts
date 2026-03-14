import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

@Injectable()
export class BookingsService {

  constructor(
    @InjectModel("Booking") private bookingModel: Model<any>
  ) {}

  async create(data: any) {

    const existing = await this.bookingModel.findOne({
      date: data.date,
      time: data.time
    });

    if (existing) {
      throw new Error("This time slot is already booked");
    }

    return this.bookingModel.create(data);
  }

async findAll() {

  return this.bookingModel
    .find()
    .populate("serviceId")
    .populate("customerId");

}
  async findOne(id: string) {
    return this.bookingModel.findById(id);
  }

async findCustomerBookings(customerId: string) {

  return this.bookingModel
    .find({ customerId })
    .populate("serviceId");

}

  async updateStatus(id: string, status: string) {
    return this.bookingModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
  }

  async remove(id: string) {
    return this.bookingModel.findByIdAndDelete(id);
  }

}