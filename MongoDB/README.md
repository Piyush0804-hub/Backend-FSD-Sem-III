EXPERIMENT 7

mongosh
use studentDB
db.createCollection("students")


EXPERIMENT 8

db.students.insertMany([
    {
        RollNo: 101,
        Name: "Rahul",
        Age: 19,
        Course: "CSE",
        City: "Delhi"
    },
    {
        RollNo: 102,
        Name: "Aman",
        Age: 21,
        Course: "IT",
        City: "Noida"
    },
    {
        RollNo: 103,
        Name: "Priya",
        Age: 22,
        Course: "CSE",
        City: "Ghaziabad"
    },
    {
        RollNo: 104,
        Name: "Neha",
        Age: 20,
        Course: "ECE",
        City: "Meerut"
    },
    {
        RollNo: 105,
        Name: "Karan",
        Age: 23,
        Course: "CSE",
        City: "Lucknow"
    }
])

db.students.find({ Age: { $gt: 20 } })
db.students.updateOne(
    { RollNo: 101 },
    { $set: { Age: 20 } }
)
db.students.deleteOne({ RollNo: 104 })