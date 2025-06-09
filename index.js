// importing express/mongodb
const { MongoClient, ServerApiVersion } = require("mongodb");
const express = require("express");
const app = express();
const cors = require("cors");

// ports
const port = process.env.PORT || 5000;

// middlewares
app.use(cors());
app.use(express.json());

// getting values from .env
require("dotenv").config();

// setting up database

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@clustercraft.fp390uo.mongodb.net/?retryWrites=true&w=majority&appName=ClusterCraft`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // connection to database of Lost Finder
    const database = client.db("LostFinder");

    // accessing AddedItems collection from database
    const addedItemsCollection = database.collection("AddedItems");

    // inserting added items from client side to database
    try {
      app.post("/items", async (req, res) => {
        const addedData = req.body;
        const result = await addedItemsCollection.insertOne(addedData);
        res.send(result);
      });
    } catch (error) {
      console.log("ERROR FROM AddedItems: ", error);
    }

    // showing added items data to the server endpoint
    try {
      app.get("/items", async (req, res) => {
        const addedData = await addedItemsCollection.find().toArray();
        res.send(addedData);
      });
    } catch (error) {
      console.log(error);
    }

    
  } finally {
    // Ensures that the client will close when you finish/error
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Hello world from LostFinder");
});

app.listen(port, () => {
  console.log(`LostFinder is running or port ${port}`);
});
