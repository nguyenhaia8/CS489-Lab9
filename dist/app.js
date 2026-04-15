"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const env_1 = require("./config/env");
const authRoute_1 = __importDefault(require("./routes/authRoute"));
const topicRoute_1 = __importDefault(require("./routes/topicRoute"));
const questionRoute_1 = __importDefault(require("./routes/questionRoute"));
const answerRoute_1 = __importDefault(require("./routes/answerRoute"));
const mongoose_1 = __importDefault(require("mongoose"));
const app = (0, express_1.default)();
exports.app = app;
app.use((0, cors_1.default)());
if (process.env.NODE_ENV !== "test") {
    app.use((0, morgan_1.default)("dev"));
}
app.use(express_1.default.json());
app.use("/api/auth", authRoute_1.default);
app.use("/api/topic", topicRoute_1.default);
app.use("/api/question", questionRoute_1.default);
app.use("/api/answer", answerRoute_1.default);
if (require.main === module) {
    mongoose_1.default
        .connect(env_1.ENV.MONGO_URI)
        .then(() => {
        console.log("MongoDB connected", mongoose_1.default.connection.db?.databaseName);
        app.listen(env_1.ENV.PORT, () => console.log(`Server is running on port ${env_1.ENV.PORT}`));
    })
        .catch((err) => console.log("DB connection err", err));
}
