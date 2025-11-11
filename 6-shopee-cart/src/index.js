import * as cartService from './services/cart.js'
import createItem from './services/item.js'

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee cart!");
const item1 = await createItem('Camisa 1 flamengo', 399.99, 1)
const item2 = await createItem('Tenis adidas', 249.99, 2)
const item3 = await createItem('Óculos Oakley', 699.99, 1)

await cartService.AddItem(myCart, item1)
await cartService.AddItem(myCart, item2)
await cartService.AddItem(myWhishList, item3)

//cartService.deleteItem(myCart, 'Camisa 1 flamengo')

//await cartService.removeItem(myCart, item2)
//await cartService.removeItem(myCart, item2)

await cartService.displayCart(myCart)

console.log("\nShopee cart TOTAL is:");

await cartService.calculeTotal(myCart)

//console.log(item2.subtotal());