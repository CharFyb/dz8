//1)

// const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax']
// let string = ''

// // for (const i of friends) {
// //   if (string !== '') {
// //     string += ', '
// //   }

// //   string += i
// // }

// // console.log(string)

//2)

// const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax']
// let string = friends.join(', ')
// console.log(string)


//3)

// const cards = [
//     'card 1',
//     'card 2',
//     'card 3',
//     'card 4',
//     'card 5'
// ]
// cards.splice(0, 2 , 'card new' , 'card in')
// console.log(cards)

//4)

// const cards = [
//     'card 1',
//     'card 2',
//     'card 3',
//     'card 4',
//     'card 5'
// ]
// const cardToRemove = 'card 3'
// const index =cards.indexOf(cardToRemove)
// if(index !== -1) {
//     cards.splice(index , 1)
// }
// console.log(cards)

//5)

// const cards = [
//     'card 1',
//     'card 2',
//     'card 3',
//     'card 4',
//     'card 5'
// ]
//     const cardToInsert = 'card 6'
//     cards.splice(5 , 0 , cardToInsert)
//     console.log(cards)


//6)


// const cards = [
//     'card 1',
//     'card 2',
//     'card 3',
//     'card 4',
//     'card 5'
// ]
// const cardToUpdate = 'card 4'
// cards.splice(3, 1 , 'new card')
// console.log(cards)