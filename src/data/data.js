import chicago from '../assets/Chicago-Deep-Dish-Pizza.jpg.webp'
import marinara from '../assets/Marinara-Pizza.jpg.webp'
import meatball from '../assets/Meatball-Pizza.jpg.webp'
import neapolitan from '../assets/Neapolitan-Pizza.jpg.webp'
import margherita from '../assets/Pizza-Margherita.jpg.webp'
import roman from '../assets/Roman-Style-Pizza.jpg.webp'
import stlouis from '../assets/St.-Louis-Pizza.jpg.webp'
import stromboli from '../assets/Stromboli.jpg.webp'
//calzones
import chickencor from '../assets/chicken-cordon-bleu-calzones.jpg'
import chickenpar from '../assets/chicken-parmesan-calzones.jpg'
import ricottaandspinach from '../assets/ricotta-and-spinach-calzones.jpg'
import sausageandpepper from '../assets/sausage-and-pepper-calzones.jpg'
import spincachart from '../assets/spinach-artichoke-calzones.jpg'

export const foodTypes = [
    {
        name: 'pizza-25',
        img: chicago,
        id: crypto.randomUUID()
    },
    {
        name: 'pizza-50',
        img: neapolitan,
        id: crypto.randomUUID()
    },
    {
        name: 'calzones',
        img: spincachart,
        id: crypto.randomUUID()
    },
]

export const foods = [
    {
        name: 'Marinara',
        category: 'pizza',
        img: marinara,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    },
    {
        name: 'Margherita',
        category: 'pizza',
        img: margherita,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    },
    {
        name: 'Meatball',
        category: 'pizza',
        img: meatball,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    },
    {
        name: 'Neapolitan',
        category: 'pizza',
        img: neapolitan,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    },
    {
        name: 'Roman',
        category: 'pizza',
        img: roman,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    },
    {
        name: 'Stromboli',
        category: 'pizza',
        img: stromboli,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    },
    {
        name: 'StLouis',
        category: 'pizza',
        img: stlouis,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    },
    {
        name: 'Chicago',
        category: 'pizza',
        img: chicago,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    },
    {
        name: 'Chicken-Cordon',
        category: 'calzones',
        img: chickencor,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    },
    {
        name: 'Chicken-Parmesan',
        category: 'calzones',
        img: chickenpar,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    },
    {
        name: 'Ricotta-and-Spinach',
        category: 'calzones',
        img: ricottaandspinach,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    },
    {
        name: 'Sausage-and-Pepper',
        category: 'calzones',
        img: sausageandpepper,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    },
    {
        name: 'Spinach-Artichoke',
        category: 'calzones',
        img: spincachart,
        id: crypto.randomUUID(),
        price: Math.floor(Math.random() * 20 + 7)
    }
]
