// CN5006 Author: Dr. Nadeem Qazi

const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://localhost:27017/Week8';

mongoose.set('strictQuery', true);

mongoose.connect(MONGO_URI, {
    useUnifiedTopology: true,
    useNewUrlParser: true
});

// MongoDB connection messages
const db = mongoose.connection;

db.on('error', function(err) {
    console.log("Error occurred during connection: " + err);
});

db.once('connected', function() {
    console.log(`Connected to ${MONGO_URI}`);
});

// -----------------------
// Creating the Schema
// -----------------------
const PersonSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: Number,
    Gender: String,
    Salary: Number
});

// Model = "modelname" and collection = "personCollection"
const Person = mongoose.model('modelname', PersonSchema, 'personCollection');


// -----------------------
// Task 1: Insert One Document
// -----------------------
const doc1 = new Person({
    name: 'Jacky',
    age: 362,
    Gender: "Male",
    Salary: 3456
});

doc1.save()
    .then((savedDoc) => {
        console.log("New document has been added to your database:", savedDoc);
    })
    .catch((err) => {
        console.error(err);
    });


// -----------------------
// Task 2: Insert Many Documents
// -----------------------
const manypersons = [
    { name: 'Simon', age: 42, Gender: "Male", Salary: 3456 },
    { name: 'Neesha', age: 23, Gender: "Female", Salary: 1000 },
    { name: 'Mary', age: 27, Gender: "Female", Salary: 5402 },
    { name: 'Mike', age: 40, Gender: "Male", Salary: 4519 }
];

Person.insertMany(manypersons)
    .then(function() {
        console.log("Multiple documents inserted");
    })
    .catch(function(error) {
        console.log(error);
    });


// -----------------------
// Task 3: Return All Documents
// -----------------------
Person.find({})
    .then(function (docs) {
        console.log("\nAll documents returned from the database:");
        console.log(docs);
        console.log(`\nTotal documents found: ${docs.length}`);
    })
    .catch(function (error) {
        console.log(error);
    });


// -----------------------
// Task 4: Find Documents with Filtering Criteria
// Gender = Female AND Age > given number
// -----------------------
const ageCriteria = 25;  // Change this value as needed

Person.find({ Gender: "Female", age: { $gt: ageCriteria } })
    .then(function(filteredDocs) {
        console.log(`\nDocuments with Gender = Female and Age > ${ageCriteria}:`);
        console.log(filteredDocs);
        console.log(`\nTotal filtered documents: ${filteredDocs.length}`);
    })
    .catch(function(error) {
        console.log(error);
    });


// -----------------------
// Task 5: Count Total Documents
// -----------------------
Person.countDocuments().exec()
    .then(count => {
        console.log(`\nTotal documents count in the collection: ${count}`);
    })
    .catch(err => {
        console.error(err);
    });


// -----------------------
// Task 6: Delete Documents with Criteria
// Delete all documents where age >= 25
// -----------------------
Person.deleteMany({ age: { $gte: 25 } }).exec()
    .then(docs => {
        console.log('\nDeleted documents result:', docs);
    })
    .catch(function(error){
        console.log(error);
    });


// -----------------------
// Task 7: Update Documents
// Update all Female documents and set Salary = 5555
// -----------------------
Person.updateMany(
    { Gender: "Female" },
    { $set: { Salary: 5555 } }  // Corrected key
).exec()
    .then(docs => {
        console.log("\nUpdate result:");
        console.log(docs);
    })
    .catch(function(error){
        console.log(error);
    });
