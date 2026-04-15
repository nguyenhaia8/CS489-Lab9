"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizeRole = exports.requireAuth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../config/env");
const userModel_1 = require("../models/userModel");
const requireAuth = async (req, res, next) => {
    try {
        const header = req.headers.authorization;
        if (!header?.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Missing token" });
        }
        const token = header.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Token not provided" });
        }
        const decoded = jsonwebtoken_1.default.verify(token, env_1.ENV.JWT_SECRET);
        const user = await userModel_1.UserModel.findById(decoded.id, {
            password: 0,
            refresh_token: 0,
            expiresAt: 0,
        });
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }
        req.user = user;
        next();
    }
    catch (error) {
        if (error instanceof jsonwebtoken_1.default.JsonWebTokenError) {
            return res.status(401).json({ message: "Invalid or expired token" });
        }
        if (error instanceof jsonwebtoken_1.default.TokenExpiredError) {
            return res.status(401).json({ message: "Token has expired" });
        }
        return res.status(401).json({ message: "Authentication failed" });
    }
};
exports.requireAuth = requireAuth;
const authorizeRole = (roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user?.role)) {
            return res.status(403).json({ message: "Access denied" });
        }
        next();
    };
};
exports.authorizeRole = authorizeRole;
