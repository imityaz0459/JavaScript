const cart = [
    {itemName: "Pen", price: 30, quantity: 5},
    {itemName: "Book", price: 50, quantity: 9},
    {itemName: "Bag", price: 80, quantity: 3}
];


for(const item of cart ){
    console.log(`${item.itemName} - ₹${item.price} x ${item.quantity} = ₹${item.price * item.quantity}`);
}


function calculateTotal(){
let total =  0;

for (const item of cart ){
    total += item.price * item.quantity;
}

return total;
}


// console.log(result);

function applyDiscount(total){
    if(total > 500 ){
        return total - total * 0.10;
    } else {
        return total;
    }
   
}

 const total = calculateTotal();
 const finalAmount = applyDiscount(total);

    console.log(total);
    console.log(finalAmount);

