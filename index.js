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

const uri =
  `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@clustercraft.fp390uo.mongodb.net/?retryWrites=true&w=majority&appName=ClusterCraft`;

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
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });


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
