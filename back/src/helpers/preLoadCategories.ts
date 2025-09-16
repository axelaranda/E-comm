import { AppDataSource } from "../config/dataSource";
import { Category } from "../entities/Category";
import { CategoryRepository } from "../repositories/category.respository";

interface ICategory {
    name: string;
}

const categoriesToPreLoad: ICategory[] = [
    { name: 'Máquinas de gimnasio' },
    { name: 'Elementos de fitness' },
    { name: 'Suplementos' },
    { name: 'Alimentación saludable' },
    { name: 'Formaciones y cursos' },
    { name: 'Libros' },
    { name: 'Indumentaria sport' },
    { name: 'Elementos deportivos' },
    { name: 'Tecnología' },
    { name: 'Aromaterapia' },
    { name: 'Skincare' },
    { name: 'Apps' },
];

export const preLoadCategories = async () => {
    const categories = await CategoryRepository.find();
    if (!categories.length) await AppDataSource.createQueryBuilder().insert().into(Category).values(categoriesToPreLoad).execute();
    console.log('Categories preloaded');
}

