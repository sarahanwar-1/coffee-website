import  cappchinno from '../assets/cappchinno.webp';
import milkcoffe from '../assets/milk coffe.webp';
import blackcoffe from '../assets/Black coffe.webp';
import espresso from '../assets/expresso.webp';
import latte from '../assets/latte.webp';
import mocha from '../assets/mocha.webp';
import americano from '../assets/americano.webp';

const products = [
    {
        id: 1,
        name: 'Cappuccino',
        price: 3.99,
        description: 'A classic Italian coffee drink made with espresso, steamed milk, and a layer of frothy milk foam.',
        image: cappchinno
        
    },
    {
        id: 2,
        name: 'Milk Coffee',
        price: 3.49,
        description: 'A smooth and creamy coffee drink made with espresso and steamed milk.',
        image: milkcoffe
        
    },
    {
        id: 3,
        name: 'Black Coffee',
        price: 2.99,
        description: 'A rich and bold cup of coffee that will wake you up.',
        image: blackcoffe
        
    },
    {
        id: 4,
        name: 'Espresso',
         price: 2.49,
        description: 'A strong and concentrated coffee drink made by forcing steam through ground coffee beans.',
        image: espresso
       
    },
    {
        id: 5,
        name: 'Latte',
        price: 4.49,
        description: 'A creamy coffee drink made with espresso and steamed milk.',
        image: latte
        
    },
    {
        id: 6,
        name: 'Mocha',
         price: 4.99,
        description: 'A delicious coffee drink made with espresso, steamed milk, and chocolate syrup.',
        image: mocha
       
    },
    {
        id: 7,
        name: 'Americano',
        price: 3.49,
        description: 'A simple coffee drink made by adding hot water to espresso.',
        image: americano
    }
];
export default products;
