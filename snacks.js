///////////////SNACK 1///////////////
// const hamburger = { name: "Cheese Burger", weight: 250 };
// const secondBurger = hamburger;
// secondBurger.name = 'Double Cheese Burger';
// secondBurger.weight = 500;

// console.log(hamburger.name); // Double Cheese Burger
// console.log(secondBurger.name ); // Double Cheese Burger

// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice? 1



///////////////SNACK 2///////////////
// const hamburger = { 
// 	name: "Cheese Burger", 
// 	weight: 250,
// 	ingredients: ["Cheese", "Meat", "Bread", "Tomato"]
// };

// const secondBurger = {...hamburger};
// secondBurger.ingredients[0] = "Salad";

// console.log(hamburger.ingredients[0]); // Salad
// console.log(secondBurger.ingredients[0]); // Salad

// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice? 1




///////////////SNACK 3///////////////
// const hamburger = { 
// 	name: "Cheese Burger", 
// 	weight: 250,
// 	maker: {
// 		name: "Anonymous Chef",
// 		restaurant: {
// 			name: "Hyur's Burgers",
// 			address: "Main Street, 123",
// 			isOpen: true,
// 		},
// 		age: 29
// 	}
// };

// const secondBurger = structuredClone(hamburger);
// const thirdBurger = structuredClone(hamburger);

// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice? 3



///////////////SNACK 4///////////////
// const chef = {
// 	name: "Chef Hyur",
// 	age: 29,
// 	makeBurger: (num = 1) => {
// 		console.log(`Ecco ${num} hamburger per te!`);
// 	},
// }

// const restaurant = {
// 	name: "Hyur's Burgers",
// 	address: {
// 		street: 'Main Street',
// 		number: 123,
// 	},
// 	openingDate: new Date(2025, 3, 11),
// 	isOpen: false,
// };

// Qual è il metodo migliore per clonare l'oggetto chef, e perché? 
// spread operator, perchè l'oggetto chef contiene solo proprietà primitive e una funzione

// Qual è il metodo migliore per clonare l’oggetto restaurant, e perché? 
// structuredClone, perchè l'oggetto restaurant contiene oggetti annidati (address) e un oggetto Date.



///////////////SNACK 5///////////////
const hamburger = { 
	name: "Cheese Burger", 
	weight: 250,
	maker: {
		name: "Anonymous Chef",
		restaurant: {
			name: "Hyur's Burgers",
			address: "Main Street, 123",
			isOpen: true,
		},
		age: 29
	}
};

const newRestaurant = {...hamburger.maker.restaurant};
newRestaurant.name = "Hyur's II";
newRestaurant.address = "Second Street, 12";
const secondBurger = {...hamburger};
secondBurger.maker.restaurant = newRestaurant;
secondBurger.maker.name = "Chef Hyur";

console.log(hamburger.maker.name); // Chef Hyur
console.log(secondBurger.maker.name); // Chef Hyur
console.log(hamburger.maker.restaurant.name); // Hyur's II
console.log(secondBurger.maker.restaurant.name); // Hyur's II
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice? 5




///////////////SNACK 6///////////////
const chef = {
	name: "Chef Hyur",
	age: 29,
	makeBurger: (num = 1) => {
		console.log(`Ecco ${num} hamburger per te!`);
	},
	restaurant: {
		name: "Hyur's Burgers",
		welcomeClient: () => {
			console.log("Benvenuto!");
		},
		address: {
			street: 'Main Street',
			number: 123,
			showAddress: () => {
				console.log("Main Street 123");
			}
		},
		isOpen: true,
	}
}
// Qual è il metodo migliore per clonare l’oggetto chef, e perché?
//  utilizzare più spread operator per copiare l'oggetto chef e gli oggetti annidati (restaurant, address)




///////////////SNACK 7///////////////
function deepClone(obj) {
	if (obj === null || typeof obj !== 'object') {
        // valore primitivo o funzione
		return obj; 
	}

	// Gestione di Array e Object
	const clone = Array.isArray(obj) ? [] : {};

	for (const key in obj) {
		const value = obj[key];
        // ricorsione
		clone[key] = deepClone(value); 
	}

	return clone;
}

const clonedChef = deepClone(chef);
// clonedChef.name= 'test';
console.log(`chef:`, chef)
console.log(`clonedChef:`, clonedChef)
