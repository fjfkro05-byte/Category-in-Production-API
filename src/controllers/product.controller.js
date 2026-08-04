const prisma = require('../prisma');

exports.getAllProducts = async (req, res) => {
    try {
        const products = await prisma.product.findMany();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'เกิดข้อผิดพลาดในการดึงข้อมูลสินค้า' });
    }
};

exports.createProduct = async (req, res) => {
    try {
        const {name, price, stock } = req.body;

        if (!name || price === underfined) {
            return res.status(400).json({ message: "Please field name and price"})
        }

        const newProduct = await prisma.product.create({
            data: {
                name,
                prisma: Number(price),
                stock: Number(stock) || 0
            }
        });

        res.status(201).json(newProduct);
    } catch {
        res.status(500).json({ message: "Add Products Unsuccess"});
    }
};