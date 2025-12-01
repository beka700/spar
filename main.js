let pro = document.querySelector('.pro')
let cartBtn = document.querySelector('#cartBtn')
let cartModal = document.querySelector('#cartModal')
let closeCart = document.querySelector('#closeCart')
let cartItems = document.querySelector('#cartItems')
let cartTotal = document.querySelector('#cartTotal')
let cartToggle = document.querySelector('#catalogToggle')
let catalogMenu = document.querySelector('#catalogMenu')

let heartBtn = document.querySelector('.menu-item:nth-child(1)')
let cartModal2 = document.querySelector('#cartModal2')
let closeCart2 = document.querySelector('#closeCart2')
let cartItems2 = document.querySelector('#cartItems2')
let cartTotal2 = document.querySelector('#cartTotal2')

let cartCounter = document.createElement('span')
cartCounter.className = 'cart-counter'
cartCounter.textContent = '0'
cartCounter.style.cssText = 'position: absolute; top: -8px; right: -8px; background: red; color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 12px;'

let heartCounter = document.createElement('span')
heartCounter.className = 'heart-counter'
heartCounter.textContent = '0'
heartCounter.style.cssText = 'position: absolute; top: -8px; right: -8px; background: red; color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 12px;'

document.querySelector('#cartBtn').parentNode.style.position = 'relative'
document.querySelector('.heart').parentNode.style.position = 'relative'
document.querySelector('#cartBtn').parentNode.appendChild(cartCounter)
document.querySelector('.heart').parentNode.appendChild(heartCounter)

let cart = []
let favorites = []

function creatMenu(eren, index) {
    return `
    <div class="pro-card" data-index='${index}'>
          <img src="${eren.img}" class="pro-img" />
          <p class="pro-title">${eren.title}</p>
          <span class="pro-price"> ${eren.price} сом </span>
          <span class="pro-gramm"> ${eren.gr} gr </span>
          <button class="pro-btn" onclick="addToCart(${index})">В корзину</button>
          <button class="pro-btn" onclick="addToFavorites(${index})" style="margin-top: 5px;">В избранное</button>
        </div>
    `
}

function menuLee(menu) {
    let items = []
    menu.map((el, index) => {
        items.push(creatMenu(el, index))
    })
    pro.innerHTML = items.join('')
}
menuLee(menuProduct)

function addToCart(index) {
    let product = menuProduct[index]
    let existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1
    } else {
        product.quantity = 1
        cart.push(product)
    }
    renderCart()
    updateCartCounter()
}

function addToFavorites(index) {
    let product = menuProduct[index]
    if (!favorites.find(item => item.id === product.id)) {
        favorites.push(product)
        renderFavorites()
        updateHeartCounter()
    }
}

function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Корзина пуста</p>'
        cartTotal.textContent = 'Итого: 0 сом'
        return
    }

    let total = 0
    cartItems.innerHTML = cart.map((el, index) => {
        let itemTotal = el.price * (el.quantity || 1)
        total += itemTotal
        return `
        <div class="cart-item">
          <p>${el.title} - ${el.price} сом × ${el.quantity || 1} = ${itemTotal} сом</p>
          <button class="cart-btn" onclick="removeFromCart(${index})">&times;</button>
        </div>
        `
    }).join('')
    cartTotal.textContent = `Итого: ${total} сом`
}

function renderFavorites() {
    if (favorites.length === 0) {
        cartItems2.innerHTML = '<p>Избранное пусто</p>'
        cartTotal2.textContent = 'Всего: 0 товаров'
        return
    }

    cartItems2.innerHTML = favorites.map((el, index) => {
        return `
        <div class="cart-item">
          <p>${el.title} - ${el.price} сом, ${el.gr} gr</p>
          <button class="cart-btn" onclick="removeFromFavorites(${index})">&times;</button>
          <button class="pro-btn" onclick="addToCartFromFavorites(${index})" style="margin-left: 10px; padding: 5px 10px; font-size: 14px;">В корзину</button>
        </div>
        `
    }).join('')
    cartTotal2.textContent = `Всего: ${favorites.length} товаров`
}

function updateCartCounter() {
    let totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0)
    cartCounter.textContent = totalItems
    if (totalItems > 0) {
        cartCounter.style.display = 'flex'
    } else {
        cartCounter.style.display = 'none'
    }
}

function updateHeartCounter() {
    heartCounter.textContent = favorites.length
    if (favorites.length > 0) {
        heartCounter.style.display = 'flex'
    } else {
        heartCounter.style.display = 'none'
    }
}

function removeFromCart(index) {
    cart.splice(index, 1)
    renderCart()
    updateCartCounter()
}

function removeFromFavorites(index) {
    favorites.splice(index, 1)
    renderFavorites()
    updateHeartCounter()
}

function addToCartFromFavorites(index) {
    let product = favorites[index]
    let existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1
    } else {
        let productCopy = {...product}
        productCopy.quantity = 1
        cart.push(productCopy)
    }
    renderCart()
    updateCartCounter()
}

cartToggle.addEventListener('click', () => {
    catalogMenu.classList.toggle('active')
})

cartBtn.addEventListener('click', () => {
    cartModal.style.display = 'block'
})

closeCart.addEventListener('click', () => {
    cartModal.style.display = 'none'
})

document.querySelector('.heart').addEventListener('click', (e) => {
    e.preventDefault()
    cartModal2.style.display = 'block'
})

closeCart2.addEventListener('click', () => {
    cartModal2.style.display = 'none'
})

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none'
    }
    if (e.target === cartModal2) {
        cartModal2.style.display = 'none'
    }
})

updateCartCounter()
updateHeartCounter()