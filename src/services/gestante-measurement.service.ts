
import prisma from "../config/prisma";

class GestanteMeasurementService {
  async create(data: any) {
    return prisma.gestanteMeasurement.create({ data });
  }

  async getAll() {
    return prisma.gestanteMeasurement.findMany();
  }

  async getById(id: string) {
    return prisma.gestanteMeasurement.findUnique({ where: { id } });
  }

  async update(id: string, data: any) {
    return prisma.gestanteMeasurement.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.gestanteMeasurement.delete({ where: { id } });
  }

  async getByGestanteId(gestanteId: string) {
    return prisma.gestanteMeasurement.findMany({ where: { gestanteId } });
  }
}

export default new GestanteMeasurementService();
