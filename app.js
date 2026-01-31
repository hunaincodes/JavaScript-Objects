//  OBJECT

// 1, How to create Object
// 2. How to get Object
// 3. Undefined and Error
// 4. Update Obhect value
// 4. Add Object
// 5. Delete Object


// var car = {
//     name: "Proton",
//     model: 2007,
//     company: "Al-Haj",
//     availabeColors: ["Black", "Blue", "White", "Red"],
//     price: 200_00_00,
//     auto: true
// }

// car.auto = false   // update
// car.door = 4       // Add
// delete car.model   // Delete

// console.log("wheel" in car);
// console.log("door" in car);


// console.log(car);
// console.log(car.otherDetails.wheels);



// var student = {
//     name: "Anas",
//     fatherName: "Raza",
//     gender: "Male",
//     dateOfBirth: 20000107,
//     cnic: 944873838429,
//     getDetail: function() {
//         // return this.name + this.fatherName + this.cnic
//         return 'Hello and Welcome! ${this.name} ${this.fatherName} ${this.gender}'
        
//     }
// }

// console.log(student.getDetail());


// var mobilePhones = {
//     apple: {
//         iphone13:{
//             price: 100_000,
//             color: "Black",
//             bettryHealth: "89per",
//         },
//         sumsung:{
//             price: 89_000,
//             color: "White",
//             bettryHealth: "65per",
//         }
//     }
// }



// for (var mob in mobilePhones){
    
// }

var mobilePhones = {
    apple: {
        iphone12: {
            price: 150_000,
            color: "orange",
            memory: "64gb",
            name: "iphone12",
            image: ""
        },
        iphone13: {
            price: 190_000,
            color: "pink",
            memory: "512gb",
            name: "iphone13"
        }
    },
    sumsung: {
        s20: {
            price: 100_000,
            color: "purple",
            memory: "32gb"
        },
        s21: {
            price: 120_000,
            color: "red",
            memory: "16gb"
        }
    },
    infinix: {
        spark40: {
            price: 40_000,
            color: "white",
            memory: "16gb"
        },
    }
}




// console.log(mobilePhones.apple.iphone12.price);
// for (var mob in mobilePhones) {
    // console.log(mob);
    
//     for (var phones in mobilePhones[mob]) {
//         console.log(mobilePhones[mob][phones]);
//     }
// }