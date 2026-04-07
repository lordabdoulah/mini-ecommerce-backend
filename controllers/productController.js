// productController.js
const mongoose = require("mongoose");

const Product = require("../models/productModel");

const getProducts = async (req, res) => {
  try {
    // 1. تحديد رقم الصفحة وعدد العناصر (مع قيم افتراضية)
    const page = Number(req.query.pageNumber) || 1; 
    const limit = 2; // لنفترض أننا نريد منتجين فقط في كل صفحة للتجربة

    // 2. إعداد خاصية البحث (Search Keyword)
    // إذا بعث المستخدم كلمة في الـ Query، نبحث عنها باستخدام الـ Regex
    const keyword = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: "i", // 'i' تعني Ignore case (لا يهم كبيراً أو صغيراً)
          },
        }
      : {};

    // 3. حساب عدد المنتجات الكلي (مهم جداً للـ Front-end)
    const count = await Product.countDocuments({ ...keyword });

    // 4. جلب البيانات بناءً على البحث والتقسيم
    const products = await Product.find({ ...keyword })
      .limit(limit)            // حدد العدد المطلوب
      .skip(limit * (page - 1)); // تخطى العناصر الخاصة بالصفحات السابقة

    // 5. إرسال الرد شامل البيانات ومعلومات الصفحات
    res.json({ 
        products, 
        page, 
        pages: Math.ceil(count / limit), // إجمالي عدد الصفحات
        totalProducts: count 
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const createProduct = async (req, res) => {
  const { name, price, image, description } = req.body;

  if (!name || name.length < 3 || price == null || price < 0) {
    return res.status(400).json({ message: "Invalid product data" });
  }

  const createdProduct = await Product.create({
    name,
    price,
    image,
    description,
    user: req.user._id
  });

  res.status(201).json(createdProduct);
};


const getProductById = async (req, res) => {
  const productId = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(productId)) {
  return res.status(400).json({ message: "Invalid ID" });
}

  const product = await Product.findById(productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
};


const deleteProduct = async (req, res) => {
  const productId = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(productId)) {
  return res.status(400).json({ message: "Invalid ID" });
}

  const product = await Product.findByIdAndDelete(productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json({ message: "Product removed" });
};
const updateProduct = async (req, res) => {
  const productId = req.params.id;
  const { name, price, image, description } = req.body;

  if (!mongoose.Types.ObjectId.isValid(productId)) {
    return res.status(400).json({ message: "Invalid ID" });
  }
    if (!name || name.length < 3 || price < 0) {
    return res.status(400).json({ message: "Invalid product data" });
  }

  const updateFields = {};

  if (name !== undefined) updateFields.name = name;
  if (price !== undefined) updateFields.price = price;
  if (image !== undefined) updateFields.image = image;
  if (description !== undefined) updateFields.description = description;

  const product = await Product.findByIdAndUpdate(
    productId,
    updateFields,
    { new: true }
  );

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
};



module.exports = { getProducts ,createProduct ,getProductById ,deleteProduct ,updateProduct};
