//Adicionar item
async function AddItem(userCart, item) {
    userCart.push(item)
}

//Calcular valor total
async function calculeTotal(userCart) {
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(`🛍️Total: ${result}`);
    
}

//Deletar item
async function deleteItem(userCart, nameItem) {
    const index = userCart.findIndex((item) => item.name === nameItem)

    if(index !== -1) {
        userCart.splice(index, 1)
    }
}

//Remover 1 item
async function removeItem(userCart, item) {
    /* const deleteIndex = index - 1;

    //Se o índice é maior do que 0, e se é menor do que o tamanho do carrinho
    if (deleteIndex >= 0 && deleteIndex < userCart.length) {
        userCart.splice(deleteIndex, 1);
    } */

    const indexFound = userCart.findIndex((prod) => prod.name === item.name)
    /* console.log("Item encontrado no index:");
    console.log(indexFound); */

    //Caso não encontre o item
    if(indexFound == -1) {
        console.log("item não encontrado");
        return;
    }

    //Item > 1, subtrair 1 item, se for = 1, deletar o item
    if(userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1
        return
    }
    
    //Caso item seja igual a 1, deletar o item
    if(userCart[indexFound].quantity == 1) {
        userCart.splice(indexFound, 1)
    }
}

async function displayCart(userCart) {
    console.log("\nShopee cart list:");
    userCart.forEach((item,index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity} | Subtotal = ${item.subtotal()}`);
        
    });
}

export {
    AddItem,
    calculeTotal,
    deleteItem,
    removeItem,
    displayCart
}