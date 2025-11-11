/*
Ações dos itens
- Criat item com subtotal
*/

//Criat item com subtotal
async function createItem(name, price, quantity) {
    return {
        name,
        price,
        quantity,
        //subtotal: () => price * quantity
        subtotal() {
            return this.price * this.quantity
        }
    }
}

export default createItem;