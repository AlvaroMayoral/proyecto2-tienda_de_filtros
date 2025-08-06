const shoes = [
  {
    Id: 1,
    nombre: 'Adidas Original',
    precio: 100,
    marca: 'Adidas',
    img: './assets/adidas1.png',
    modelo: 'Forum Buckle',
    color: 'blue',
    btn: 'Comprar'
  },
  {
    Id: 2,
    nombre: 'Adidas Original',
    precio: 120,
    marca: 'Adidas',
    img: './assets/adidas2.png',
    modelo: 'Campus',
    color: ['green', 'white'],
    btn: 'Comprar'
  },
  {
    id: 3,
    nombre: 'Adidas Original',
    precio: 90,
    marca: 'Adidas',
    img: './assets/adidas3.png',
    modelo: 'Gazelle',
    color: ['pink', 'blue'],
    btn: 'Comprar'
  },
  {
    id: 4,
    nombre: 'Adidas Original',
    precio: 120,
    marca: 'Adidas',
    img: './assets/adidas4.png',
    modelo: 'Handball Spezial',
    color: ['black', 'pink'],
    btn: 'Comprar'
  },
  {
    id: 5,
    nombre: 'Adidas Original',
    precio: 140,
    marca: 'Adidas',
    img: './assets/adidas5.png',
    modelo: 'Handball Spezial',
    color: ['white', 'red'],
    btn: 'Comprar'
  },
  {
    id: 6,
    nombre: 'New Balance',
    precio: 80,
    marca: 'New Balance',
    img: './assets/new1.png',
    modelo: 'NB 9060',
    color: 'blue',
    btn: 'Comprar'
  },
  {
    id: 7,
    nombre: 'New Balance',
    precio: 120,
    marca: 'New Balance',
    img: './assets/new2.png',
    modelo: 'NB 327',
    color: ['white', 'green'],
    btn: 'Comprar'
  },
  {
    id: 8,
    nombre: 'New Balance',
    precio: 100,
    marca: 'New Balance',
    img: './assets/new3.png',
    modelo: 'NB 9060',
    color: ['brown', 'red'],
    btn: 'Comprar'
  },
  {
    id: 9,
    nombre: 'New Balance',
    precio: 150,
    marca: 'New Balance',
    img: './assets/new4.png',
    modelo: 'NB 480',
    color: ['white', 'red'],
    btn: 'Comprar'
  },
  {
    id: 10,
    nombre: 'Nike Original',
    precio: 120,
    marca: 'Nike',
    img: './assets/nike1.png',
    modelo: 'Air Max 1',
    color: ['white', 'green'],
    btn: 'Comprar'
  },
  {
    id: 11,
    nombre: 'Nike Original',
    precio: 90,
    marca: 'Nike',
    img: './assets/nike2.png',
    modelo: 'Nike Revolution',
    color: ['blue', 'grey'],
    btn: 'Comprar'
  },
  {
    id: 12,
    nombre: 'Nike Original',
    precio: 100,
    marca: 'Nike',
    img: './assets/nike3.png',
    modelo: 'Dunk Low',
    color: ['green', 'white'],
    btn: 'Comprar'
  },
  {
    id: 13,
    nombre: 'Nike Original',
    precio: 150,
    marca: 'Nike',
    img: './assets/nike4.png',
    modelo: 'Air Max SC',
    color: ['green', 'gold', 'white'],
    btn: 'Comprar'
  },
  {
    id: 14,
    nombre: 'Nike Original',
    precio: 130,
    marca: 'Nike',
    img: './assets/nike5.png',
    modelo: 'Air Force',
    color: ['red', 'white'],
    btn: 'Comprar'
  },
  {
    id: 15,
    nombre: 'Nike Original',
    precio: 70,
    marca: 'Nike',
    img: './assets/nike6.png',
    modelo: 'Full Force Low',
    color: ['white', 'blue'],
    btn: 'Comprar'
  },
  {
    id: 16,
    nombre: 'Nike Original',
    precio: 160,
    marca: 'Nike',
    img: './assets/nike7.png',
    modelo: 'Air Max SC',
    color: ['grey', 'black', 'white'],
    btn: 'Comprar'
  }
]

const header = document.querySelector('header')
const main = document.createElement('main')
document.body.appendChild(main)
header.insertAdjacentElement('afterend', main)
const figure = document.createElement('figure')
figure.classList = 'jdshop'
const image = document.createElement('img')
image.src = 'assets/JD.jpeg'
image.alt = 'JD shop'
image.classList.add('jd-image')
figure.appendChild(image)
const form = document.createElement('form')
form.id = 'filter'
form.classList = 'hidden'
main.appendChild(figure)
main.appendChild(form)

const toogleBtn = document.querySelector('#form-toogleBtn')
let formVisible = false

const toogleForm = () => {
  if (formVisible) {
    form.classList.add('hidden')
    formVisible = false
  } else {
    form.classList.remove('hidden')
    formVisible = true
  }
}

toogleBtn.addEventListener('click', toogleForm)

const brands = []
const prizes = []
const fillbrands = (shoes) => {
  brands.splice(0)
  for (const shoe of shoes) {
    if (!brands.includes(shoe.marca)) {
      brands.push(shoe.marca)
    }
  }
}

const fillprizes = (shoes) => {
  prizes.splice(0)
  const uniquePrices = []

  for (const shoe of shoes) {
    if (!uniquePrices.includes(shoe.precio)) {
      uniquePrices.push(shoe.precio)
    }
  }
  uniquePrices.sort((a, b) => b - a)
  for (let i = 0; i < uniquePrices.length; i++) {
    prizes.push(uniquePrices[i])
  }
}

fillbrands(shoes)
fillprizes(shoes)
// filtro
const filterShoes = () => {
  const selectedbrand = document.querySelector('#brand').value
  const selectedprize = document.querySelector('#prize').value
  console.log(selectedprize)
  const filteredShoes = []

  for (const shoe of shoes) {
    const userbrand = !selectedbrand || shoe.marca === selectedbrand
    const userprice = !selectedprize || shoe.precio <= Number(selectedprize)

    if (userbrand && userprice) {
      filteredShoes.push(shoe)
    }
  }

  filteredShoes.sort((a, b) => b.precio - a.precio)
  printshoes(filteredShoes)
}

const createSelects = () => {
  const select_brand = document.createElement('select')
  const select_prize = document.createElement('select')
  select_brand.id = 'brand'
  select_prize.id = 'prize'

  const placeholder_brand = document.createElement('option')
  placeholder_brand.value = ''
  placeholder_brand.textContent = 'Elige marca'
  placeholder_brand.selected = true
  select_brand.appendChild(placeholder_brand)

  const placeholder_prize = document.createElement('option')
  placeholder_prize.value = ''
  placeholder_prize.textContent = 'Elige precio max'
  placeholder_prize.selected = true
  select_prize.appendChild(placeholder_prize)

  const filterButton = document.createElement('button')
  filterButton.textContent = 'Filtrar'
  filterButton.classList = 'form-btn'
  filterButton.type = 'button'
  filterButton.addEventListener('click', filterShoes)
  form.appendChild(filterButton)

  const resetButton = document.createElement('button')
  resetButton.textContent = 'Limpiar'
  resetButton.classList = 'form-btn'
  resetButton.type = 'button'
  resetButton.addEventListener('click', () => {
    select_brand.value = ''
    select_prize.value = ''
    printshoes(shoes)
  })
  form.appendChild(resetButton)

  for (const brand of brands) {
    const option_brand = document.createElement('option')
    option_brand.value = brand
    option_brand.textContent = brand
    select_brand.appendChild(option_brand)
  }

  form.appendChild(select_brand)

  for (const prize of prizes) {
    const option_prize = document.createElement('option')
    option_prize.value = prize
    option_prize.textContent = `${prize} €`
    select_prize.appendChild(option_prize)
  }

  form.appendChild(select_prize)
}

const printshoes = (shoes) => {
  let sectionshoes = document.getElementById('shoes')
  if (!sectionshoes) {
    sectionshoes = document.createElement('section')
    sectionshoes.id = 'shoes'
    sectionshoes.classList = 'section-shoes'
    main.appendChild(sectionshoes)
  }

  sectionshoes.innerHTML = ''

  const randomShoes = shoes.slice().sort(() => 0.5 - Math.random())

  for (const shoe of randomShoes) {
    const article = document.createElement('article')
    const figure = document.createElement('figure')
    const img = document.createElement('img')
    const div = document.createElement('div')
    const divModelPrize = document.createElement('div')
    const nombre = document.createElement('p')
    const modelo = document.createElement('h3')
    const precio = document.createElement('p')
    const btn = document.createElement('button')

    figure.appendChild(img)
    div.appendChild(nombre)
    div.appendChild(divModelPrize)
    divModelPrize.appendChild(modelo)
    divModelPrize.appendChild(precio)
    article.appendChild(figure)
    article.appendChild(div)
    article.appendChild(btn)
    sectionshoes.appendChild(article)

    article.classList.add('shoe-container')
    precio.classList.add('prize')
    div.classList.add('details')
    divModelPrize.classList.add('modelprize')

    img.src = shoe.img
    nombre.textContent = shoe.nombre
    modelo.textContent = shoe.modelo
    precio.textContent = `${shoe.precio} €`
    btn.textContent = shoe.btn
  }
}

printshoes(shoes)
createSelects()
