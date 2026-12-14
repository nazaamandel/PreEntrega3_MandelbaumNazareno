/*Situation
You are building a simulator to register people for a programming workshop.
The workshop has 5 seats available and only people over 18 years old can register.
The system must request data with prompts until the seats are filled
or until the user enters "0"*/

const MaxSeats = 5;
const MinAge = 18;

let seats = 0;
let participantName = "x";
do {
    participantName = prompt("Enter your full name ('0' to finish): ");
    ValidateName(participantName);
    if (participantName !== "0") {
        let age = prompt("Enter your age: ");
        age = parseInt(age);
        ValidateAge(age, participantName);

    }
    const seatsLeft=(seats) => MaxSeats-seats;
    console.log("Seats left: " + seatsLeft(seats));
} while (seats < MaxSeats && participantName !== "0");

const showFinishedMessage = () => alert("Finished. " + seats + " seat(s) occupied");
showFinishedMessage();

function ValidateAge(age, participantName) {
    if (isNaN(age)) {
        console.log("Invalid age. Please enter a valid age.");
        age = prompt("Enter your age: ");
        age = parseInt(age);
        ValidateAge(age, participantName);
    }
    if (age >= MinAge) {
        console.log("Congratulations " + participantName + ", you have successfully registered for the Programming Workshop!");
        seats++;
    } else {
        console.log("You cannot register because you are under 18 years old.");
    }
}

function ValidateName(name) {
    // if name is empty or is not a letter, prompt the user again
    if (name === "0") {
        console.log("You have chosen to finish the registration process.");
        return;
    } else if (!/^[a-zA-Z\s]+$/.test(name.trim()) || name.trim() === "") {
        console.log("Invalid name. Please enter a valid name (letters and spaces only).");
        participantName = prompt("Enter your full name ('0' to finish): ");
        ValidateName(participantName);
    }
}    