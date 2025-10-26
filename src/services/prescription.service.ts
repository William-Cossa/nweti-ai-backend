
import prisma from "../config/prisma";

class PrescriptionService {
  async create(data: any) {
    return prisma.prescription.create({ data });
  }

  async getAll() {
    return prisma.prescription.findMany();
  }

  async getById(id: string) {
    return prisma.prescription.findUnique({ where: { id } });
  }

  async update(id: string, data: any) {
    return prisma.prescription.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.prescription.delete({ where: { id } });
  }

  async getByChildId(childId: string) {
    return prisma.prescription.findMany({ where: { childId } });
  }
}

export default new PrescriptionService();
