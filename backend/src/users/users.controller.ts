import { Controller, Post, Get, Body, Param,Patch } from "@nestjs/common";
import { UsersService } from "./users.service";

@Controller("users")
export class UsersController {

  constructor(private service: UsersService) {}

  @Post("register")
  async register(@Body() data: any) {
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

  @Patch(":id")
async updateUser(@Param("id") id: string, @Body() data: any) {
  return this.service.update(id, data);
}
}