async function classic(){
    try{
        const maindata = await fetch("https://dummyjson.com/products")
        const data = await maindata.json();
        displayProducts(data.products)
        console.log("kitty", data);
    }
    
    catch(error){
        console.log("error", error);
        
    }

}
function displayProducts(products){
    let con = document.getElementById("product_list")
    con.innerHTML="";
     products.map((e,i)=>{

        let productCard= `
       <div class="product-card" >
        <div class="title"> ${e.title}</div>
        </div>`;
   
        con.innerHTML+=productCard;
     });
     
}


classic();




