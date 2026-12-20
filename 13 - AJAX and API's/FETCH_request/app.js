/**
 * FETCH API
 *  The newer ways of making requests via JS
 *  Supports promises
 *  Not supported in Internet Explorer   
 */

// Return a promise
// fetch("https://swapi.dev/api/people/1/")
//     .then((res) => {
//         console.log("RESOLVED! ", res);
//         res.json().then((data) => { 
//             console.log("Json done ", data)
//         })
//     })
//     .catch((res) => {
//         console.log("ERROR ", res);
//     })

// fetch("https://swapi.dev/api/people/1/")
//     .then( (res) => {
//         console.log("RESOLVED! ", res);
//         return res.json(); // res.json() also return a promise
//     })
//     .then ( (data) =>{
//         console.log(data);
//     })
//     .catch( (e) => {
//         console.log("ERROR ", e);
//     });

const loadStarWarsPeople = async () => {
    try {
        const res = await fetch("https://swapi.dev/api/people/1/");
        const data = await res.json();
        console.log(data);
    } catch (e) {
        console.log("ERROR ", e);
    }
}

loadStarWarsPeople()