"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProfile = exports.verifyAccount = exports.refreshToken = exports.signin = exports.signup = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const userModel_1 = require("../models/userModel");
const env_1 = require("../config/env");
const constant_1 = require("../config/constant");
const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const existingUser = await userModel_1.UserModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        const hashPassword = await bcrypt_1.default.hash(password, 10);
        const newUser = await userModel_1.UserModel.create({
            username,
            email,
            password: hashPassword,
        });
        res.status(201).json({
            success: true,
            data: {
                userId: newUser._id,
                username: newUser.username,
                email: newUser.email,
            },
        });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ success: false, message: error.message });
        }
        else {
            res.status(500).json({ success: false, message: "Something went wrong" });
        }
    }
};
exports.signup = signup;
const signin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel_1.UserModel.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        // check valid password
        const isPasswordValid = await bcrypt_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        // prepare token
        const accessToken = jsonwebtoken_1.default.sign({ id: user._id.toString(), email: user.email }, env_1.ENV.JWT_SECRET, { expiresIn: constant_1.TIME_EXPRIRE_ACCESS_TOKEN });
        const refreshToken = jsonwebtoken_1.default.sign({ id: user._id, email: user.email }, env_1.ENV.JWT_REFRESH_SECRET, { expiresIn: constant_1.TIME_EXPRIRE_REFRESH_TOKEN });
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 2);
        const updatedUser = await userModel_1.UserModel.findByIdAndUpdate(user._id, {
            refresh_token: refreshToken,
            expiresAt: expiresAt,
        }, { new: true, projection: { password: 0 } });
        res.status(200).json({
            success: true,
            data: {
                accessToken,
                refreshToken,
                user: {
                    userId: updatedUser?._id,
                    username: updatedUser?.username,
                    email: updatedUser?.email,
                    role: updatedUser?.role,
                    theme: updatedUser?.theme,
                    language: updatedUser?.language,
                },
            },
        });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ success: false, message: error.message });
        }
        else {
            res.status(500).json({ success: false, message: "Something went wrong" });
        }
    }
};
exports.signin = signin;
const refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) {
            return res.status(401).json({ message: "Refresh token is required" });
        }
        const decoded = jsonwebtoken_1.default.verify(refreshToken, env_1.ENV.JWT_REFRESH_SECRET);
        const newExpiresAt = new Date();
        newExpiresAt.setDate(newExpiresAt.getDate() + 2);
        const accessToken = jsonwebtoken_1.default.sign({ id: decoded.id, email: decoded.email }, env_1.ENV.JWT_SECRET, { expiresIn: constant_1.TIME_EXPRIRE_ACCESS_TOKEN });
        const newRefreshToken = jsonwebtoken_1.default.sign({
            id: decoded.id,
            email: decoded.email,
        }, env_1.ENV.JWT_REFRESH_SECRET, { expiresIn: constant_1.TIME_EXPRIRE_REFRESH_TOKEN });
        const updatedUser = await userModel_1.UserModel.findOneAndUpdate({
            _id: decoded.id,
            refresh_token: refreshToken,
            expiresAt: { $gte: new Date() },
        }, {
            refresh_token: newRefreshToken,
            expiresAt: newExpiresAt,
        }, { new: true, projection: { password: 0, refresh_token: 0, expiresAt: 0 } });
        if (!updatedUser) {
            return res
                .status(401)
                .json({ message: "Invalid or expired refresh token" });
        }
        res.status(200).json({
            success: true,
            data: {
                accessToken,
                refreshToken: newRefreshToken,
            },
        });
    }
    catch (error) {
        if (error instanceof jsonwebtoken_1.default.JsonWebTokenError) {
            return res
                .status(401)
                .json({ success: false, message: "Invalid refresh token" });
        }
        if (error instanceof Error) {
            res.status(500).json({ success: false, message: error.message });
        }
        else {
            res.status(500).json({ success: false, message: "An error occurred" });
        }
    }
};
exports.refreshToken = refreshToken;
const verifyAccount = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await userModel_1.UserModel.findOne({ email });
        if (!user) {
            return res.json({
                success: true,
                message: "You can use this email to sign up",
            });
        }
        else {
            return res.json({ success: false, message: "Email already exists" });
        }
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ success: false, message: error.message });
        }
        else {
            res.status(500).json({ success: false, message: "Something went wrong" });
        }
    }
};
exports.verifyAccount = verifyAccount;
const updateProfile = async (req, res) => {
    try {
        const { theme, language } = req.body;
        const user = req.user;
        const updateUser = await userModel_1.UserModel.findByIdAndUpdate({ _id: user?._id }, {
            theme: theme,
            language: language,
        });
        if (updateUser) {
            res.json({ success: true, message: "Update profile successfully" });
        }
        else {
            res.json({ success: false, message: "Update profile failed" });
        }
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ success: false, message: error.message });
        }
        else {
            res.status(500).json({ success: false, message: "Something went wrong" });
        }
    }
};
exports.updateProfile = updateProfile;
