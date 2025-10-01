import Realm from "realm";

// Define the Book schema
const BookSchema = {
  name: "Book",
  properties: {
    id: "string", // Primary key
    title: "string",
    thumbnail: "string",
    author: "string",
    createdAt: "date",
  },
  primaryKey: "id",
};

// Define the User schema
const UserSchema = {
  name: "User",
  properties: {
    id: "string", // Primary key
    name: "string",
    email: "string",
    password: "string", // Consider encrypting passwords!
    createdAt: "date",
  },
  primaryKey: "id",
};

// Define the Message schema (for real-time user communication)
const MessageSchema = {
  name: "Message",
  properties: {
    id: "string", // Primary key
    senderId: "string",
    receiverId: "string",
    content: "string",
    timestamp: "date",
  },
  primaryKey: "id",
};

// Initialize Realm with the schemas
const realmConfig = {
  schema: [BookSchema, UserSchema, MessageSchema],
  schemaVersion: 1, // Increment this if you make changes to schemas
};

let realmInstance;

const getRealm = async () => {
  if (!realmInstance) {
    realmInstance = await Realm.open(realmConfig);
  }
  return realmInstance;
};

export { getRealm };
