import Product from "../models/product.js"


//product controller එකේ functions 5ක් තියෙනවා. ඒවා තමයි createProduct, getAllProducts, getProductById, updateProduct, deleteProduct.
//CRUDc operations
//C - Create
//R - Read
//U - Update
//D - Delete 


//CREATE PRODUCT FUNCTION එක
export async function createProduct(req,res){


    //user request එකේ tokrn එක null නම් unauthorized කියලා reject කරන්න ඕනේ. 
    if(req.user == null){

        res.status(401).json({message : "Unauthorized"})
        return

    }

    //user එක admin user එකක්ද කියලා check කරන්න ඕනේ.
    if(!req.user.isAdmin){
        res.status(403).json({message : "Only admins can create products"})
        return
    }

    try{

        //request එකේ එන product id එක existingProduct කියලා variable එකකට assign කරලා තියෙනවා. 
        const existingProduct = await Product.findOne( {productId : req.body.productId} )

        //productId එකක් කියන්නෙ unique feture එකක්. ඒ නිසා මේ productId එකෙන් product එකක් තියෙනවාද කියලා check කරන්න ඕනේ.
        if(existingProduct != null){
            res.status(400).json({message : "Product with this productId already exists"})
            return
        }

        //user request එක null නැතිනම්,
        //user එක admin කෙනෙක්නම්,
        //ඒ productId එක unique නම්,
        //product එක create කරන්න ඕනේ. 

        const product = new Product(req.body)

        await product.save()

        res.json({message : "Product created successfully"})

    }catch(err){
        res.status(500).json({message : err.message})
    }
    
}




//GET ALL PRODUCTS FUNCTION එක
export async function getAllProducts(req,res){

    try{

        //request එකේ user කෙනෙක් ඉන්නවානම් හා request එක දාල තියන්නේ Admin කෙනෙක් නම් හා ඒ product එක Available නම් ඔක්කොම products return කරන්න ඕනේ.
        if(req.user!=null && req.user.isAdmin){
            const products = await Product.find()
            res.json(products)

        //request එක දාල තියන්නේ Admin කෙනෙක් නෙවේ නම් හා ඒ product එක Available නම් Available products පමනක් return කරන්න ඕනේ.
        }else{
            const products = await Product.find( {isAvailable : true} )
            res.json(products)
        }
        

    }catch(err){
        res.status(500).json({message : err.message})
    }

}


//GET PRODUCT BY ID FUNCTION එක
export async function getProductById(req,res){

    try{

        const product = await Product.findOne( {productId : req.params.productId} )

        //product එක තියෙනවාද කියලා check කරන්න ඕනේ.
        if(product == null){
            res.status(404).json({message : "Product not found"})
            return
        }

        //available product විතරක් usersට return කරන්න ඕනේ.
        if(product.isAvailable){

            res.json(product)

        //available product වඑකක් නෙවයිනම්     
        }else{

            //user admin කෙනෙක් නිසා ඉල්ලන product එක available උනත් නැතත් එය පෙන්වන්න ඕනි.
            if(req.user!=null && req.user.isAdmin){

                res.json(product)
               
            //user admin කෙනෙක් නෙවෙයි නම් unavailable product එකක් return කරන්නැ.    
            }else{
                res.status(403).json({message : "Only admins can view unavailable products"})
                return
            }
        }

    }catch(err){
        res.status(500).json({message : err.message})
    }

}





//UPDATE PRODUCT FUNCTION එක
export async function updateProduct(req,res){

    //product එකක් update කරන්න user එක admin user එකක් විය යුතුයි.
    if(req.user!=null && req.user.isAdmin){

        try{
            //update කරන්න ඕනේ product එක තියෙනවාද කියලා check කරන්න ඕනේ.
            //request එකේ body එකේ productId එක තියනවනම් ඒක update කරන්න බැහැ.
            if(req.body.productId != null){
                res.status(400).json({message : "productId cannot be updated"})
                return
            }
            
            //product එක update කරනවා
            await Product.updateOne( {productId : req.params.productId} , req.body )

            res.json({message : "Product updated successfully"})

        }catch(err){
            res.status(500).json({message : err.message})
        }
            //user admin කෙනෙක් නෙවෙයි නම්    
    }else{
        res.status(403).json({message : "Only admins can update products"})
        return
    }
}






//DELETE PRODUCT FUNCTION එක
export async function deleteProduct(req,res){

    //product එකක් delete කරන්න user එක admin user එකක් විය යුතුයි.
    if(req.user!=null && req.user.isAdmin){

        try{

            //product එක තියෙනවාද කියලා check කරන්න ඕනේ. req.body.productId නෙවේයි req.params.productId කියල දාන්නේ.
            const product = await Product.findOne( {productId : req.params.productId} )
            if(product == null){
                res.status(404).json({message : "Product not found"})
                return
            }

            //product එක delete කරනවා. req.body.productId නෙවේයි req.params.productId කියල දාන්නේ.
            await Product.deleteOne( {productId : req.params.productId} )

            res.json({message : "Product deleted successfully"})

        }catch(err){
            res.status(500).json({message : err.message})
        }

    //user admin කෙනෙක් නෙවෙයි නම්    
    }else{
        res.status(403).json({message : "Only admins can delete products"})
        return
    }

}
