// Objects are collections of properties
// Properties are a key-value pair

const person = {
    firstName: 'Mick',
    lastName: 'Jagger'
}

let  comment = {
    username: 'sillyGoose420',
    downVotes: 19,
    upVotes: 214,
    netScore: 195,
    commentText: 'Tastes like chicken lol',
    tags: ['#hilarious', '#funny', '#silly'],
    isGilded: false
}

comment.username = 'zeusGod1'

console.log(comment['downVotes'])
console.log(comment.upVotes)
console.log(comment.username)

// all keys are converted to strings