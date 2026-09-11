function Student(firstName, lastName, birthYear, grades) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.birthYear = birthYear;
    this.grades = grades;

    this.attendance = new Array(25);
    this.attendanceIndex = 0;

    this.getAge = function () {
        const currentYear = new Date().getFullYear();

        return currentYear - this.birthYear;
    };

    this.getAverageGrade = function () {
        if (this.grades.length === 0) {
            return 0;
        }

        let total = 0;

        this.grades.forEach(function (grade) {
            total += grade;
        });

        return total / this.grades.length;
    };

    this.present = function () {
        if (this.attendanceIndex <= 24) {
            this.attendance[this.attendanceIndex] = true;
            this.attendanceIndex++;
        }
    };

    this.absent = function () {
        if (this.attendanceIndex <= 24) {
            this.attendance[this.attendanceIndex] = false;
            this.attendanceIndex++;
        }
    };

    this.summary = function () {
        const averageGrade = this.getAverageGrade();

        let attended = 0;

        this.attendance.forEach(function (item) {
            if (item === true) {
                attended += 1;
            }
        });

        let averageAttendance = 0;

        if (this.attendanceIndex > 0) {
            averageAttendance = attended / this.attendanceIndex;
        }

        if (averageGrade > 90 && averageAttendance > 0.9) {
            return "Молодець!";
        } else if (averageGrade > 90 || averageAttendance > 0.9) {
            return "Добре, але можна краще";
        } else {
            return "Редиска!";
        }
    };
}

const student1 = new Student(
    "Anna",
    "Smith",
    2000,
    [95, 94, 98, 92, 96]
);

for (let i = 0; i < 19; i++) {
    student1.present();
}

student1.absent();

console.log("Student 1:");
console.log(student1.firstName, student1.lastName);
console.log("Age:", student1.getAge());
console.log("Average grade:", student1.getAverageGrade());
console.log("Summary:", student1.summary());

const student2 = new Student(
    "John",
    "Brown",
    2001,
    [92, 95, 91, 94]
);

for (let i = 0; i < 16; i++) {
    student2.present();
}

for (let i = 0; i < 4; i++) {
    student2.absent();
}

console.log("Student 2:");
console.log(student2.firstName, student2.lastName);
console.log("Age:", student2.getAge());
console.log("Average grade:", student2.getAverageGrade());
console.log("Summary:", student2.summary());

const student3 = new Student(
    "Kate",
    "Wilson",
    2002,
    [70, 75, 80, 72]
);

for (let i = 0; i < 16; i++) {
    student3.present();
}

for (let i = 0; i < 4; i++) {
    student3.absent();
}

console.log("Student 3:");
console.log(student3.firstName, student3.lastName);
console.log("Age:", student3.getAge());
console.log("Average grade:", student3.getAverageGrade());
console.log("Summary:", student3.summary());