// importing express/mongodb
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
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
    // accessing RecoveredItems collection from database
    const RecoveredItemsCollection = database.collection("RecoveredItems");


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

    // sorting all items with their date


    // show data by their id
    try {
      app.get("/items/:id", async (req, res) => {
        const id = req.params.id;
        const query = { _id: new ObjectId(id) };
        const singleData = await addedItemsCollection.findOne(query);
        res.send(singleData);
      });
    } catch (error) {
      console.log("Error when get single data by id: ", error);
    }

    // inserting recovered data from client side to database
    try {
      app.post("/allRecovered", async (req, res) => {
        const recoveredItemsData = req.body;
        const result = await RecoveredItemsCollection.insertOne(
          recoveredItemsData
        );
        res.send(result);
      });
    } catch (error) {
      console.log("Error while inserting Items status data: ", error);
    }

    // display recovered data with api
    try {
      app.get("/allRecovered", async (req, res) => {
        const recoveredItemsData =
          await RecoveredItemsCollection.find().toArray();
        res.send(recoveredItemsData);
      });
    } catch (error) {
      console.log("Error when get data from database: ", error);
    }

    // display recovered data by id
    try {
      app.get("/allRecovered/:id", async (req, res) => {
        const id = req.params.id;
        const query = { _id: new ObjectId(id) };
        const result = await RecoveredItemsCollection.findOne(query);
        res.send(result);
      });
    } catch (error) {
      console.log("Error while get recovered data by id: ", error);
    }

    // updating items data
    try {
      app.patch("/items", async (req, res) => {
        const updatedData = req.body;
        // update query
        const query = { _id: new ObjectId(updatedData?.recoveredId) };

        // updated data from client side
        const updateDoc = {
          $set: {
            postType: updatedData?.postType,
            thumbnail: updatedData?.thumbnail,
            title: updatedData?.title,
            description: updatedData?.description,
            category: updatedData?.category,
            location: updatedData?.location,
            date: updatedData?.date,
          },
        };

        const result = await addedItemsCollection.updateOne(query, updateDoc);
        res.send(result);
      });

      // deleting items data
      try {
        app.delete("/items", async (req, res) => {
          const {id} = req.body;
          const query = {_id: new ObjectId(id)};
          const result = await addedItemsCollection.deleteOne(query);
          res.send(result)
        });
      } catch (error) {
        console.log("Error while deleting data from server side: ", error);
      }
    } catch (error) {
      console.log("Error while patching items data: ", error);
    }

    // get latest items
    try {
      app.get("/latestItems", async (req, res) => {
        const sortedData = await addedItemsCollection.find().sort({date: 1}).limit(6).toArray();
        res.send(sortedData)
      })
    } catch (error) {
      console.log("Error while getting latest items: ", error)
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
