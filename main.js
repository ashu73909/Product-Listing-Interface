const buttonR=document.getElementById("btn");
const productContRef=document.getElementById("prod-cont");

buttonR.addEventListener("click",async ()=>{
    try{
        const response= await fetch('https://api.freeapi.app/api/v1/public/randomproducts',{
            method:'GET'
        });
        if(!response.ok){
            throw new Error(`HTTP error ${response.status}`)
        }
        const recvData=await response.json();
        const data=await recvData.data.data;

        //prevents duplicate data from comming , on every click it clears previous innerHTML of container and loads fresh data from API
        productContRef.innerHTML="";
        //we didn't used nested for loop here instead we used forEach
        data.forEach((item) => {
            const card=document.createElement("div");
            card.classList.add("s-card");
            const image=document.createElement("img");
            image.classList.add("s-image");
            image.src=item.thumbnail;


            const productAll=document.createElement("div");
            productAll.innerHTML=`
            <p><strong>Product:</strong>${item.title}</p>
            <p><strong>Brand:</strong>${item.brand}</p>
            <p><strong>Description:</strong>${item.description}</p>
            <p><strong>Price:$</strong>${item.price}</p>
            <p><strong>Rating:</strong>${item.rating}</p>
            <p>Stock(${item.stock})--/--category(${item.category})</p>
            `
            const div=document.createElement("div");
            div.classList.add("BTNcont");
            const addBtn=document.createElement("button");
            addBtn.classList.add("addbutton")
            addBtn.textContent="Add to the cart"
            div.append(addBtn);

            card.append(image);
            card.append(productAll);
            card.append(div);
            productContRef.append(card);
        });
    }
    catch(e){
        console.error(e);
        productContRef.innerHTML=`
        <h1>Failed to load products 🤐</h1>
        `;
    }
});