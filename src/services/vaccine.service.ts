import prisma from "../config/prisma";

class VaccineService {
  // Vaccine CRUD
  async createVaccine(data: any) {
    return prisma.vaccine.create({ data });
  }

  async getAllVaccines() {
    return prisma.vaccine.findMany();
  }

  async getVaccineById(id: string) {
    return prisma.vaccine.findUnique({ where: { id } });
  }

  async updateVaccine(id: string, data: any) {
    return prisma.vaccine.update({
      where: { id },
      data,
    });
  }

  async deleteVaccine(id: string) {
    return prisma.vaccine.delete({ where: { id } });
  }

  // VaccinationRecord CRUD
  async createVaccinationRecord(data: any) {
    return prisma.vaccinationRecord.create({ data });
  }

  async getVaccinationRecordsByChild(childId: string) {
    return prisma.vaccinationRecord.findMany({ where: { childId } });
  }

  async getVaccinationRecordById(id: string) {
    return prisma.vaccinationRecord.findUnique({ where: { id } });
  }

  async updateVaccinationRecord(id: string, data: any) {
    return prisma.vaccinationRecord.update({
      where: { id },
      data,
    });
  }

  async deleteVaccinationRecord(id: string) {
    return prisma.vaccinationRecord.delete({ where: { id } });
  }
}

export default new VaccineService();
