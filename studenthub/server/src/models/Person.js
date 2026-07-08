export class Person {
  constructor(data) {
    this.id = data.id;
    this.fullName = data.fullName;
    this.email = data.email;
    this.role = data.role;
  }

  // Encapsulation
  getFullName() { return this.fullName; }
  getEmail() { return this.email; }
}