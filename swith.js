/**
 * price list
 * coffee $2
 * sandwich $5
 * salad $4
 * lemon cake $3
 */

function selectitem(item) {
    let price = 0;
    switch (item) {
        case "coffee":
            price = 2
            break
        case "sandwich":
            price = 5
            break
        case "salad":
            price = 4
            break
        case "lemon cake":
            price = 3
            break
        default:
            return "Item not found"
    }
    return `You selected ${item} and the price is $${price}`
}   
console.log(selectitem("sandwich")) 