const { MongoClient } = require("mongodb");
const util = require("node:util");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";

function formatOutput(val) {
  return util.inspect(val, { depth: null, colors: false, compact: false });
}

async function main() {
  const client = new MongoClient(MONGO_URI);
  await client.connect();

  try {
    const db = client.db("contact");
    console.log("test> use contact");
    console.log("switched to db contact");

    const existing = await db.listCollections({ name: "contactlist" }).toArray();
    if (existing.length > 0) {
      await db.collection("contactlist").drop();
    }

    console.log('contact> db.createCollection("contactlist")');
    await db.createCollection("contactlist");
    console.log("{ ok: 1 }");

    const contactlist = db.collection("contactlist");

    console.log("\ncontact> db.contactlist.insertMany([...])");
    const insertResult = await contactlist.insertMany([
      { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
      { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
      { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
      { lastName: "Alex", firstName: "brown", age: 4 },
      { lastName: "Denzel", firstName: "Washington", age: 3 },
    ]);
    console.log(formatOutput(insertResult));

    console.log("\ncontact> db.contactlist.find()");
    console.log(formatOutput(await contactlist.find().toArray()));

    const firstId = insertResult.insertedIds[0];
    console.log(`\ncontact> db.contactlist.findOne({ _id: ObjectId("${firstId}") })`);
    console.log(formatOutput(await contactlist.findOne({ _id: firstId })));

    console.log("\ncontact> db.contactlist.find({ age: { $gt: 18 } })");
    console.log(formatOutput(await contactlist.find({ age: { $gt: 18 } }).toArray()));

    console.log(
      '\ncontact> db.contactlist.find({ age: { $gt: 18 }, $or: [{ firstName: /ah/i }, { lastName: /ah/i }] })'
    );
    console.log(
      formatOutput(
        await contactlist
          .find({
            age: { $gt: 18 },
            $or: [{ firstName: /ah/i }, { lastName: /ah/i }],
          })
          .toArray()
      )
    );

    console.log(
      '\ncontact> db.contactlist.updateOne({ lastName: "Kefi", firstName: "Seif" }, { $set: { firstName: "Anis" } })'
    );
    console.log(
      formatOutput(
        await contactlist.updateOne(
          { lastName: "Kefi", firstName: "Seif" },
          { $set: { firstName: "Anis" } }
        )
      )
    );

    console.log("\ncontact> db.contactlist.deleteMany({ age: { $lt: 5 } })");
    console.log(formatOutput(await contactlist.deleteMany({ age: { $lt: 5 } })));

    console.log("\ncontact> db.contactlist.find()");
    console.log(formatOutput(await contactlist.find().toArray()));
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
