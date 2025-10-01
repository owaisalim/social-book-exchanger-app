import { getRealm } from './realmConfig'; // Import Realm initialization

// Function to add a book
export const addBook = async (bookData) => {
  const realm = await getRealm();
  realm.write(() => {
    realm.create('Book', bookData); // Add book to Realm
  });
};

// Function to fetch all books
export const getBooks = async () => {
  const realm = await getRealm();
  return realm.objects('Book');
};

// Function to add a user
export const addUser = async (userData) => {
  const realm = await getRealm();
  realm.write(() => {
    realm.create('User', userData);
  });
};

// Function to get user by ID
export const getUserById = async (userId) => {
  const realm = await getRealm();
  return realm.objects('User').filtered(`id == "${userId}"`)[0];
};

// Function to send a message
export const sendMessage = async (messageData) => {
  const realm = await getRealm();
  realm.write(() => {
    realm.create('Message', messageData);
  });
};

// Function to get messages between users
export const getMessagesBetweenUsers = async (senderId, receiverId) => {
  const realm = await getRealm();
  return realm.objects('Message').filtered(
    `(senderId == "${senderId}" AND receiverId == "${receiverId}") OR (senderId == "${receiverId}" AND receiverId == "${senderId}")`
  );
};
