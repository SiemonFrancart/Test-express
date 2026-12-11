import { MongoClient } from "mongodb";
import dotenv from "dotenv";
import express from "express";
const app = express();
const port = 3000;
import cors from "cors";

// MongoDB / Database code
dotenv.config();
const clientCredentials = process.env.MONGO_URI;
const client = new MongoClient(clientCredentials);
const dataBase = client.db("Sprookjes");
const sprookjesData = dataBase.collection("sprookjesData");
export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

export async function insertSprookjes() {
  const data = [
    {
      id: 1,
      title: "Hans en Grietje",
      image: "/Hans_en_grietje.jpg",
      creatorName: "Priscilla Onya Sheka",
    },
    {
      id: 2,
      title: "De wolf en de 7 Geitjes",
      image: "/De_Wolf_en_7geitjes.jpg",
      creatorName: "Alexander De Loecker",
    },
    {
      id: 3,
      title: "Rapunzel",
      image: "/Rapunzel.jpg",
      creatorName: "Nisrine Assarar",
    },
  ];
  const options = { ordered: true };
  const result = await sprookjesData.insertMany(data, options);
}

export async function disconnectFromMongoDB() {
  await client.close();
}

// Express code
app.use(cors());

app.get("/api/sprookjes", async (_request, response) => {
  try {
    const sprookjes = await sprookjesData.find().toArray();
    response.json(sprookjes);
  } catch (error) {
    response.status(500).send("Fout bij ophalen Sprookjes");
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

// calling functions
try {
  connectToMongoDB();
  // insertSprookjes();
} catch (error) {
  console.log(error);
}
