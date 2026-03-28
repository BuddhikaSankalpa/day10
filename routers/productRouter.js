import express from "express"
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "../controllers/productController.js"

const productRouter = express.Router()


productRouter.post("/" , createProduct)
productRouter.get("/" , getAllProducts)

productRouter.get("/search", (req,res)=>{
    res.json({message : "Search endpoint"})
})

productRouter.get("/:productId" , getProductById)  //:productId කියලා path parameter එකක් තියෙනවා නම් ඒවා නම් ඒවා, /search වගේ query parameter වලට යටින් තමා ප්‍රින්ට් කරන්න ඕනේ. 
productRouter.delete("/:productId" , deleteProduct)//මේවා උඩින් කලොත් /search කියල type කලත් ඒවා /:productId එකට assign වෙනවා.
productRouter.put("/:productId" , updateProduct)
export default productRouter