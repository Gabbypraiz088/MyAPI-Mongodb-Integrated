const Product = require('../Models/productModel');
const cloudinary = require("../middleware/cloudinary");

const User = require('../Models/userModel');
const sendEmail = require("../Middlewares/emailSender");


exports.createProductwithEmail = async (req, res) => {
  try {
    const { name, price } = req.body;

    const product = new Product({ name, price });
    await product.save();

    // 🔥 Get all admins
    const admins = await User.find({ role: "admin" });
    const adminEmails = admins.map(a => a.email);

    // 📧 Send email
    const subject = "New Product Created";
    const message = `
      <h3>New Product Alert 🚀</h3>
      <p>A new product has been created:</p>
      <ul>
        <li><strong>Name:</strong> ${product.name}</li>
        <li><strong>Price:</strong> ${product.price}</li>
      </ul>
    `;

    if (adminEmails.length > 0) {
      await sendEmail(adminEmails, subject, message);
    }

    return res.status(201).json({
      message: "Product created and admins notified",
      product,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};


exports.updateProductImage = async (req, res) => {
  try {
    const productId = req.params.id;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.ImageUrl) {
      const publicId = product.ImageUrl.split("/").pop().split(".")[0];
      await cloudinary.uploader.destroy(`products/${publicId}`);
    }

    product.ImageUrl = req.file.path;

    await product.save();

    res.status(200).json({
      message: "Image updated successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET all products
exports.getProducts = async (req, res) => {
    try{
        const product = await Product.find();
        res.status(200).json(product);
    } catch(error){
    res.status(500).json({message: error.message})
    }
};

// GET a single product
exports.getProduct = async(req,res) => {
    try{
        const {id} = req.params;
        const product = await Product.findById(id);

        if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }
        res.status(200).json(product);
    } catch(error){
        res.status(500).json({message: error.message})
    }
};

// Create a product
exports.createProduct = async(req,res) => {
    try{
        const product = await Product.create(req.body)
        res.status(200).json(product)

    } catch(error){
    res.status(500).json({message: error.message})
    }
};

// Update a product
exports.updatedProduct = async(req, res) =>{
    try{
        const {id} = req.params;
        const product = await Product.findByIdAndUpdate(id, req.body);

        if (!product){
            return res.status(404).json({message: "Product Does Not Exist!"})
        }
        const updatedProduct = await Product.findById(id, req.body)
        res.status(200).json(updatedProduct)
    } catch(error){
        res.status(500).json({message:error.message})  
    }
};

//delete a product
exports.deleteProduct = async(req, res) => {
    try{
            const {id} = req.params;
            await Product.findByIdAndDelete(id)
    
            if (!product){
               return res.status(404).json({message: "Product Doesn't Exist!"})
            }
            res.status(200).json({message: "Deleted Successfully!"})
    
        } catch(error){
            res.status(500).json({message: error.message})
        }
};