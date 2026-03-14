import { Controller, Post, Get, Patch, Delete, Body, Param } from "@nestjs/common";
import { BookingsService } from "./bookings.service";

@Controller("bookings")
export class BookingsController {

  constructor(private service: BookingsService) {}

  @Post()
  async create(@Body() data: any) {
    return this.service.create(data);
  }

  @Get()
  async findAll() {
    return this.service.findAll();
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    return this.service.findOne(id);
  }

  @Get("customer/:customerId")
  async findCustomerBookings(@Param("customerId") customerId: string) {
    return this.service.findCustomerBookings(customerId);
  }

  @Patch(":id/status")
  async updateStatus(@Param("id") id: string, @Body() body: any) {
    return this.service.updateStatus(id, body.status);
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    return this.service.remove(id);
  }

}