
import prisma from "../config/prisma";

class ReminderService {
  async create(data: any) {
    return prisma.reminder.create({ data });
  }

  async getAll() {
    return prisma.reminder.findMany();
  }

  async getById(id: string) {
    return prisma.reminder.findUnique({ where: { id } });
  }

  async update(id: string, data: any) {
    return prisma.reminder.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.reminder.delete({ where: { id } });
  }

  async getByChildId(childId: string) {
    return prisma.reminder.findMany({ where: { childId } });
  }
}

export default new ReminderService();
