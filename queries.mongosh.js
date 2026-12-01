// 1. Create / switch to the "contact" database and create "contactlist" collection
use contact;
db.createCollection("contactlist");

// 2. Insert the 5 contact documents
db.contactlist.insertMany([
  { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
  { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
  { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
  { lastName: "Alex", firstName: "brown", age: 4 },
  { lastName: "Denzel", firstName: "Washington", age: 3 }
]);

// 3. Display all of the contacts list
db.contactlist.find();

// 4. Display all information about only one person using his ID
// Replace the ObjectId below with an actual _id from your collection
const sampleContact = db.contactlist.findOne({ lastName: "Ben" });
db.contactlist.findOne({ _id: sampleContact._id });

// 5. Display all the contacts with an age > 18
db.contactlist.find({ age: { $gt: 18 } });

// 6. Display all the contacts with an age > 18 and name containing "ah"
db.contactlist.find({
  age: { $gt: 18 },
  $or: [{ firstName: /ah/i }, { lastName: /ah/i }]
});

// 7. Change the contact's first name from "Kefi Seif" to "Kefi Anis"
db.contactlist.updateOne(
  { lastName: "Kefi", firstName: "Seif" },
  { $set: { firstName: "Anis" } }
);

// 8. Delete the contacts that are aged under 5
db.contactlist.deleteMany({ age: { $lt: 5 } });

// 9. Display all of the contacts list after updates/deletions
db.contactlist.find();
