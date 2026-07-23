// let observers = [];

// function attach(observer) {
//     observers.push(observer);
// }

// function detach(observer) {
//     let newObservers = [];

//     for (let i of observers) {
//         if (i != observer) {
//             newObservers.push(i);
//         }
//     }

//     observers = newObservers;
// }

// function notify(message) {
//     for (let i of observers) {
//         console.log(i + " : " + message);
//     }
// }

// attach("A");
// attach("B");

// notify("Holiday");

// attach("C");
// detach("B");

// notify("Exam");
// notify("Fest");

// let students = [];
// function attach(student) {
//     students.push(student);
// }
// function notify(message) {
//     for (let student of students) {
//         console.log(student + " notified: " + message);
//     }
// }
// attach("Rahul");
// attach("Priya");
// notify("Tomorrow is a holiday");
// notify("Exam on Monday");

