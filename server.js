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
      title: "De jeneverboom",
      creatorName: "Lars Chokier",
      link: "https://ehb-mct.github.io/WebEnMobile1-InteractiefSprookje-LarsChokier/",
    },
    {
      id: 2,
      title: "De wolf en de 7 Geitjes",
      creatorName: "Alexander De Loecker",
      link: "https://ehb-mct.github.io/Web-MobileI_Sprookje_AlexanderDeLoecker/",
    },
    {
      id: 3,
      title: "Het Lelijke eend",
      creatorName: "Nawfel Amechrouk",
      link: "https://ehb-mct.github.io/Web-Mobile1-Milestone-NawfelAmechrouk/",
    },
    {
      id: 4,
      title: "Rapunzel",
      creatorName: "Nisrine Assarar",
      link: "https://ehb-mct.github.io/WebMobile-Milestone-nisrineassarar/#/rapunzel",
    },
  ];
  const options = { ordered: true };
  // const result = await sprookjesData.insertMany(data, options);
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
} catch (error) {
  console.log(error);
}
