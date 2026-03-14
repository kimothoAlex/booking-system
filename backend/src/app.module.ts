import { Module, OnModuleInit } from "@nestjs/common";
import { MongooseModule, InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { UsersModule } from "./users/users.module";
import { ServicesModule } from "./services/services.module";
import { BookingsModule } from "./bookings/bookings.module";
import { AuthModule } from "./auth/auth.module";

import { UserSchema } from "./users/schemas/user.schema";
import { createAdmin } from "./admin.seed";

@Module({
  imports: [
    MongooseModule.forRoot("mongodb://localhost:27017/bookings"),

    // 👇 THIS LINE FIXES YOUR ERROR
    MongooseModule.forFeature([
      { name: "User", schema: UserSchema }
    ]),

    UsersModule,
    ServicesModule,
    BookingsModule,
    AuthModule
  ],
})
export class AppModule implements OnModuleInit {

  constructor(
    @InjectModel("User") private userModel: Model<any>
  ) {}

  async onModuleInit() {
    await createAdmin(this.userModel);
  }

}