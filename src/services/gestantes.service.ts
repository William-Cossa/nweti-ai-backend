
import prisma from "../config/prisma";

class GestanteService {
  async create(data: any) {
    return prisma.gestante.create({ data });
  }

  async getAll() {
    return prisma.gestante.findMany();
  }

  async getById(id: string) {
    return prisma.gestante.findUnique({ where: { id } });
  }

  async update(id: string, data: any) {
    return prisma.gestante.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.gestante.delete({ where: { id } });
  }
}

export default new GestanteService();
