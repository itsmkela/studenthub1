import { BaseService } from './BaseService.js';

export class StudentService extends BaseService {
  async addStudent(studentData) {
    const { studentId, firstName, lastName, gender, dateOfBirth, department = "General", level = "Year 1" } = studentData;

    const dummyPersonId = "cmr850yvk0000smb8ws5w70q1"; // Badilisha na ID yako ya admin

    return await this.prisma.student.create({
      data: {
        studentId: studentId || "STU" + Date.now().toString().slice(-6),
        firstName,
        lastName,
        gender,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : new Date(),
        department,
        level,
        personId: dummyPersonId
      }
    });
  }

  async getAllStudents() {
    return await this.prisma.student.findMany({
      include: { person: true }
    });
  }

  async updateStudent(id, updateData) {
    return await this.prisma.student.update({
      where: { id },
      data: updateData
    });
  }

  async deleteStudent(id) {
    return await this.prisma.student.delete({ where: { id } });
  }
}