const { MongoClient, GridFSBucket } = require("mongodb");

// Use the correct environment variable
const mongoURI = process.env.MONGO_URI; // Changed from MONGO_URL to match other services, or ensure .env has it

if (!mongoURI) {
    // throw new Error("❌ MONGO_URI environment variable is not defined");
    // Don't throw top level to allow server to start, but connection will fail
    console.error("❌ MONGO_URI environment variable is not defined");
}

const dbName = "travel_journal"; // Or parse from URI

let bucket;
let client;

const connectGridFS = async () => {
    try {
        if (!mongoURI) return;
        client = new MongoClient(mongoURI);
        await client.connect();

        const db = client.db(dbName); // Note: If URI has db name, this might override or be ignored? usually client.db() gets default from URI if not specified, but here hardcoded "travel_journal" might not be what user wants if they use a different name in URI. 
        // Best practice: client.db() without args to use URI db.
        // But original code hardcoded it. I will try to use global connection if possible or stick to original.
        // Original: const db = client.db(dbName);

        bucket = new GridFSBucket(db, { bucketName: "uploads" });

        console.log("✅ MongoDB GridFS connected successfully");
    } catch (error) {
        console.error("❌ Failed to connect GridFS:", error);
        // process.exit(1); 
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
