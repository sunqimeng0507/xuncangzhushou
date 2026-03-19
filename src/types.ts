export type CategoryLevel = '一级分类' | '二级分类';

export interface InspectionType {
  id: string;
  level: CategoryLevel;
  level1: string;
  level2?: string;
  createUser: string;
  createTime: string;
  updateUser: string;
  updateTime: string;
}

export interface ImportTemplate {
  level: CategoryLevel;
  level1: string;
  level2?: string;
}
