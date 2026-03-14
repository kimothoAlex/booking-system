import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import * as bcrypt from "bcrypt";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {

  constructor(
    @InjectModel("User") private userModel: Model<any>,
    private jwtService: JwtService
  ) {}

  async register(data: any) {

    const existingUser = await this.userModel.findOne({ email: data.email });

    if (existingUser) {
      throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.userModel.create({
      ...data,
      password: hashedPassword
    });

    return user;

  }

  async login(email: string, password: string) {

    const user = await this.userModel.findOne({ email });

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      throw new Error("Invalid credentials");
    }

    const payload = {
      userId: user._id,
      role: user.role
    };

    const token = this.jwtService.sign(payload);

    return {
      access_token: token,
      user
    };

  }

}