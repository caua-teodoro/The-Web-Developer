const form = document.querySelector('#tweetForm');

// EXAMPLE 1
// form.addEventListener("submit", function (e) {
//     e.preventDefault(); // Stop the normal behavior of submition
//     console.log("SUBMITED");
// });

// EXAMPLE 2
function makePost(valueUsername, valueTweet) {
    return {
        username: valueUsername,
        tweet: valueTweet,
        postDate: now.toDateString()
    }
}


const inputUsername = document.querySelector("#username");
const inputTweet = document.querySelector("#tweet");
const listTweets = document.querySelector("#tweets");
const now = new Date();

// inputUsername.value = "nice";

form.addEventListener("submit", function(e) {
    e.preventDefault();
    const newPost = makePost(inputUsername.value, inputTweet.value);
    const newLI = document.createElement('LI');
    newLI.innerText = `${newPost.tweet} -  ${newPost.username} - ${newPost.postDate}`;
    listTweets.appendChild(newLI);

    inputTweet.value =  "";
} )