export type Category = {
  id: string;
  name: string;
  parentId: string | null;
  icon: string | null;
  createdAt: string;
  updatedAt: string;
  children: Category[];
};
