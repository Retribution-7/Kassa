import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class CategoryService {
  constructor(private readonly prisma: PrismaService) {}
  async getCategoryTree() {
    const categories = await this.prisma.category.findMany();

    const map = new Map();
    for (const cat of categories) {
      map.set(cat.id, { ...cat, children: [] });
    }

    const result: any[] = [];
    for (const cat of categories) {
      const mappedItem = map.get(cat.id);

      if (!cat.parentId) {
        result.push(mappedItem);
      } else {
        const parent = map.get(cat.parentId);

        if (parent) {
          parent.children.push(mappedItem);
        }
      }
    }

    return result;
  }
}
