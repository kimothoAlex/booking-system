import { Model } from "mongoose";
import * as bcrypt from "bcrypt";

export async function createAdmin(userModel: Model<any>) {

const adminExists = await userModel.findOne({ role: "admin" });

if(adminExists) return;

const hashedPassword = await bcrypt.hash("admin123",10);

await userModel.create({
name:"System Admin",
email:"admin@system.com",
password:hashedPassword,
role:"admin"
});

console.log("Default admin created");
console.log("Email: admin@system.com");
console.log("Password: admin123");

}