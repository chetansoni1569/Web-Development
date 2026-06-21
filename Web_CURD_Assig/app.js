const express = require("express");
const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
    patientName: String,
    age: Number,
    disease: String,
    DoctorName: String,
    fees: Number
});

const Patient = mongoose.model("Patient", patientSchema);

const app = express();

app.set("view engine", "ejs");

mongoose.connect("mongodb://127.0.0.1:27017/hospitalDB")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("home");
});

app.get("/add-patient", (req, res) => {
    res.render("addpatient");              //router 
});
app.get("/patients", async (req, res) => {

    const patients = await Patient.find();

    res.send(patients);

});

app.post("/add-patient", async (req, res) => {

    const patient = new Patient({
        patientName: req.body.patientName,
        age: req.body.age,
        disease: req.body.disease,
        DoctorName: req.body.DoctorName,
        fees: req.body.fees
    });

    await patient.save();

    res.send("Patient Added Successfully");
});
app.get("/update-patient", async (req, res) => {

    await Patient.updateOne(
        { patientName: "Chetan Verma" },
        { fees: 5000 }
    );

    res.send("Patient Updated Successfully");

});
app.get("/delete-patient", async (req, res) => {

    await Patient.deleteOne({
        patientName: "Chetan Verma"
    });

    res.send("Patient Deleted Successfully");

});
app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});