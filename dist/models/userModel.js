"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const mongoose_1 = require("mongoose");
const userSchema = new mongoose_1.Schema({
    username: { type: String, require: true },
    email: { type: String, require: true, unique: true },
    password: { type: String, require: true },
    role: { type: String, enum: ["Admin", "User"], default: "User" },
    refresh_token: { type: String },
    expiresAt: { type: Date },
    theme: { type: String, enum: ["light", "dark"], default: "light" },
    language: { type: String, enum: ["en", "vi"], default: "en" },
}, { timestamps: true });
exports.UserModel = (0, mongoose_1.model)("user", userSchema);
