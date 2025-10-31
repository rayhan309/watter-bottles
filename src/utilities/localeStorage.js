/**
 * 
 * */


const getCartLocalStorage = () => {
    const stroedCartString = localStorage.getItem('cart');
    if (stroedCartString) {
        const storedCart = JSON.parse(stroedCartString);
        return storedCart;
    }
    return [];
}

const seveCartToLocalStorage = cart => {
    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart', cartStringified);
}

const removeLocalStorageId = id => {
    const removeCart = getCartLocalStorage();
    const newCart = removeCart.filter(cart => cart !== id)
    seveCartToLocalStorage(newCart)
}

const addItemToCartLocalStored = id => {
    const cart = getCartLocalStorage();
    cart.push(id)
    // const newCart = [...cart, id]

    // seve new cart to the local storage
    seveCartToLocalStorage(cart)
}

export {
    getCartLocalStorage as getToCart,
    addItemToCartLocalStored as addToStoredCart,
    removeLocalStorageId as removeId
}