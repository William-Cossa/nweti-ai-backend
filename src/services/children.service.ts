
import prisma from "../config/prisma";

class ChildService {
  async create(data: any) {
    return prisma.child.create({ data });
  }

  async getAll() {
    return prisma.child.findMany();
  }

  async getById(id: string) {
    return prisma.child.findUnique({ where: { id } });
  }

  async update(id: string, data: any) {
    return prisma.child.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.child.delete({ where: { id } });
  }
}

export default new ChildService();
