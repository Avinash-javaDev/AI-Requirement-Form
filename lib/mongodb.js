import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is missing in .env.local");
}

let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
 
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri);
    global._mongoClientPromise = client.connect();
    console.log("MongoDB connecting (dev)...");
  }
  clientPromise = global._mongoClientPromise;
} else {

  client = new MongoClient(uri);
  clientPromise = client.connect();
  console.log("MongoDB connecting (prod)...");
}

export default clientPromise;
