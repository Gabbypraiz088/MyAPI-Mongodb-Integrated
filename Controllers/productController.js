const Product = require('../productModel')

// GET all products
const getProducts = async (req, res) => {
    try{
        const product = await Product.find({});
        res.status(200).json(product);
    } catch(error){
    res.status(500).json({message: error.message})
    }
};

// GET a single product
const getProduct = async(req,res) => {
    try{
        const {id} = req.params;
        const product = await Product.findById(id);
        res.status(200).json(product);
    } catch(error){
        res.status(500).json({message: error.message})
    }
};

// Create a product
const createProduct = async(req,res) => {
    try{
        const product = await Product.create(req.body)
        res.status(200).json(product)

    } catch(error){
    res.status(500).json({message: error.message})
    }
};

// Update a product
const updatedProduct = async(req, res) =>{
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
const deleteProduct = async(req, res) => {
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
}




module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updatedProduct,
    deleteProduct,

}