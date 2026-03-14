import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from "@nestjs/common";

import { ServicesService } from "./services.service";

@Controller("services")
export class ServicesController {

  constructor(private service: ServicesService) {}

  // Create service (admin)
  @Post()
  async create(@Body() data: any) {
    return this.service.create(data);
  }

  // Get all services (customers)
  @Get()
  async findAll() {
    return this.service.findAll();
  }

  // Get one service
  @Get(":id")
  async findOne(@Param("id") id: string) {
    return this.service.findOne(id);
  }

  // Update service (admin)
  @Patch(":id")
  async update(@Param("id") id: string, @Body() data: any) {
    return this.service.update(id, data);
  }

  // Delete service (admin)
  @Delete(":id")
  async remove(@Param("id") id: string) {
    return this.service.remove(id);
  }

}