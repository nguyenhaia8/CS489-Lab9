"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const path_1 = __importDefault(require("path"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config({ path: path_1.default.join(__dirname, "..", "..", ".env") });
const env_1 = require("../config/env");
const constant_1 = require("../config/constant");
const userModel_1 = require("../models/userModel");
const topicModel_1 = require("../models/topicModel");
const questionModel_1 = require("../models/questionModel");
const SEED_USERS = [
    {
        username: "admin",
        email: "admin@local.test",
        password: "Admin123!",
        role: constant_1.ROLE.ADMIN,
    },
    {
        username: "user",
        email: "user@local.test",
        password: "User123!",
        role: constant_1.ROLE.USER,
    },
];
const SEED_TOPICS = [
    {
        name: "[Seed] JavaScript Basics",
        description: "Sample JavaScript questions for API testing.",
        questions: [
            "What is the difference between let and const?",
            "What is a closure in JavaScript?",
        ],
    },
    {
        name: "[Seed] Web APIs",
        description: "Sample HTTP/REST questions for API testing.",
        questions: [
            "What does HTTP status 401 mean?",
            "What is idempotency in REST?",
        ],
    },
];
const force = process.argv.includes("--force");
async function seedUsers() {
    for (const u of SEED_USERS) {
        const hash = await bcrypt_1.default.hash(u.password, 10);
        await userModel_1.UserModel.findOneAndUpdate({ email: u.email }, {
            username: u.username,
            email: u.email,
            password: hash,
            role: u.role,
        }, { upsert: true, new: true });
    }
}
async function removeSeedTopicsAndQuestions() {
    const names = SEED_TOPICS.map((t) => t.name);
    const topics = await topicModel_1.TopicModel.find({ name: { $in: names } });
    const ids = topics.map((t) => t._id);
    if (ids.length > 0) {
        await questionModel_1.QuestionModel.deleteMany({ topicId: { $in: ids } });
        await topicModel_1.TopicModel.deleteMany({ _id: { $in: ids } });
    }
}
async function seedTopicsAndQuestions() {
    for (const t of SEED_TOPICS) {
        const topic = await topicModel_1.TopicModel.create({
            name: t.name,
            description: t.description,
        });
        for (const q of t.questions) {
            await questionModel_1.QuestionModel.create({
                topicId: topic._id,
                question: q,
            });
        }
    }
}
async function main() {
    if (!env_1.ENV.MONGO_URI) {
        console.error("Missing MONGO_URI in .env");
        process.exit(1);
    }
    await mongoose_1.default.connect(env_1.ENV.MONGO_URI);
    console.log("Connected:", mongoose_1.default.connection.db?.databaseName);
    const marker = await userModel_1.UserModel.findOne({ email: SEED_USERS[0].email });
    if (marker && !force) {
        console.log("Sample data already exists. Run with --force to delete seed topics/users and re-seed.");
        await mongoose_1.default.disconnect();
        process.exit(0);
    }
    if (force) {
        await removeSeedTopicsAndQuestions();
        await userModel_1.UserModel.deleteMany({
            email: { $in: SEED_USERS.map((u) => u.email) },
        });
        console.log("Cleared previous seed data (--force).");
    }
    await seedUsers();
    await seedTopicsAndQuestions();
    console.log("\nDone. Test accounts:");
    for (const u of SEED_USERS) {
        console.log(`  ${u.role}: ${u.email} / ${u.password}`);
    }
    console.log(`\nTopics: ${SEED_TOPICS.map((t) => t.name).join(", ")}`);
    await mongoose_1.default.disconnect();
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
