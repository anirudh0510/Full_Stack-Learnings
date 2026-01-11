//Connect to MongoDB

const { MongoClient } = require("mongodb");
// or as an es module:
// import { MongoClient } from 'mongodb'

// Connection URL
const url =
  "mongodb+srv://darkstarchampion05:Darkstar1!123@coddingadda.h0mdmkv.mongodb.net/"; //this url is used to connect with ther server cluster we made in mongodb

const client = new MongoClient(url);

// Database Name
const dbName = "CoderArmy";

async function main() {
  // Use connect method to connect to the server
  await client.connect();
  console.log("Connected successfully to server");
  const db = client.db(dbName);
  const collection = db.collection("user");

  // the following code examples can be pasted here...

  //find all documents
  const findResult = await collection.find({}).toArray();
  console.log("Found documents =>", findResult);

  //insert
  const insertResult = await collection.insertMany([
    { a: 1 },
    { a: 2 },
    { a: 3 },
  ]);
  console.log("Inserted documents =>", insertResult);

  return "done.";
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());
