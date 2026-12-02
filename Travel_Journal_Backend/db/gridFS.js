const { MongoClient, GridFSBucket } = require("mongodb");

// Use the correct environment variable
const mongoURI = process.env.MONGO_URL;

if (!mongoURI) {
    throw new Error("❌ MONGO_URL environment variable is not defined");
}

const dbName = "travel_journal";

let bucket;
let client;

const connectGridFS = async () => {
    try {
        client = new MongoClient(mongoURI);
        await client.connect();

        const db = client.db(dbName);
        bucket = new GridFSBucket(db, { bucketName: "uploads" });

        console.log("✅ MongoDB GridFS connected successfully");
    } catch (error) {
        console.error("❌ Failed to connect GridFS:", error);
        process.exit(1); // Crash container so Kubernetes restarts it
    }
};

const getBucket = () => {
    if (!bucket) {
        throw new Error("GridFS not initialized");
    }
    return bucket;
};

module.exports = {
    connectGridFS,
    getBucket
};
