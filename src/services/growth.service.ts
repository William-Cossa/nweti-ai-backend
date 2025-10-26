
import prisma from "../config/prisma";

class GrowthService {
  async create(data: any) {
    return prisma.growthRecord.create({ data });
  }

  async getAll() {
    return prisma.growthRecord.findMany();
  }

  async getById(id: string) {
    return prisma.growthRecord.findUnique({ where: { id } });
  }

  async update(id: string, data: any) {
    return prisma.growthRecord.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.growthRecord.delete({ where: { id } });
  }

  async getByChildId(childId: string) {
    return prisma.growthRecord.findMany({ where: { childId } });
  }
}

export default new GrowthService();
