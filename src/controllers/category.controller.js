const prisma = require('../prisma');


exports.getAllCategories = async (req, res) => {
    try {
        const categories = await prisma.category.findMany();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: 'เกิดข้อผิดพลาดในการดึงข้อมูลหมวดหมู่' });
    }
};


exports.getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await prisma.category.findUnique({
            where: { id: Number(id) }
        });

        if (!category) {
            return res.status(404).json({ error: 'ไม่พบหมวดหมู่ที่ต้องการ' });
        }

        res.json(category);
    } catch (error) {
        res.status(500).json({ error: 'เกิดข้อผิดพลาดในการดึงข้อมูลหมวดหมู่' });
    }
};


exports.createCategory = async (req, res) => {
    try {
        const { name, description, isActive } = req.body;

        if (!name) {
            return res.status(400).json({ error: 'กรุณากรอกชื่อหมวดหมู่ (name)' });
        }

        const category = await prisma.category.create({
            data: {
                name,
                description,
                isActive
            }
        });

        res.status(201).json(category);
    } catch (error) {
        res.status(500).json({ error: 'เกิดข้อผิดพลาดในการเพิ่มหมวดหมู่' });
    }
};


exports.updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, isActive } = req.body;

        const category = await prisma.category.update({
            where: { id: Number(id) },
            data: { name, description, isActive }
        });

        res.json(category);
    } catch (error) {
        res.status(500).json({ error: 'เกิดข้อผิดพลาดในการแก้ไขหมวดหมู่' });
    }
};


exports.deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.category.delete({
            where: { id: Number(id) }
        });

        res.json({ message: 'ลบหมวดหมู่เรียบร้อยแล้ว' });
    } catch (error) {
        res.status(500).json({ error: 'เกิดข้อผิดพลาดในการลบหมวดหมู่' });
    }
};
