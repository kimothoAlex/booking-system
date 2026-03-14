import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";

@Schema({ timestamps: true })
export class Booking {

  @Prop({ type: Types.ObjectId, ref: "User" })
  customerId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: "Service" })
  serviceId: Types.ObjectId;

  @Prop()
  date: string;

  @Prop()
  time: string;

  @Prop({ default: "pending" })
  status: string;

}

export const BookingSchema = SchemaFactory.createForClass(Booking);