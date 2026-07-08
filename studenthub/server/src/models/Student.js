import { Person } from './Person.js';

export class Student extends Person {   // Inheritance
  constructor(data) {
    super(data);
    this.studentId = data.studentId;
    this.firstName = data.firstName;
    this.lastName = data.lastName;
    this.gender = data.gender;
    this.department = data.department;
    this.course = data.course;
    this.level = data.level;
    this.status = data.status;
  }

  getFullStudentInfo() {   // Polymorphism
    return `${this.firstName} ${this.lastName} - ${this.level} ${this.department}`;
  }
}