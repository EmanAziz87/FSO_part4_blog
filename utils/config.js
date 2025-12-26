require("dotenv").config();

const MONGODB_URI = `mongodb+srv://azizeman467:${process.env.MONGODB_PASSWORD}@cluster0.xqn6w5o.mongodb.net/blogApp?appName=Cluster0`;
const PORT = process.env.PORT;

module.exports = { MONGODB_URI, PORT };
