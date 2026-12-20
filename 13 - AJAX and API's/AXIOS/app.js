/**
 * AXIOS
 *  A library for making http requests
 */

// axios.get("https://swapi.dev/api/people/1/")
//     .then((res) => {
//         console.log("RESPONSE: ", res);
//     })
//     .catch((e) => {
//         console.log("ERROR ", e);
//     });


const getStartWarsPerson = async (id) => {
    try {
        const res = await axios.get(`https://swapi.dev/api/people/${id}/`);
        console.log(res.data);
    } catch (e) {
        console.log("ERROR ", e);
    }
}

// getStartWarsPerson(5);
// getStartWarsPerson(4);
// getStartWarsPerson(1);


const btn = document.querySelector('button');
const h1 = document.querySelector('h1');

const getDadJoke = async () => {
  try {
    const config = { headers: { Accept: 'application/json' } };
    const res = await axios.get('https://icanhazdadjoke.com/', config);
    return res.data.joke;
  } catch (e) {
    console.error('Could not fetch joke:', e);
    return 'No jokes available right now.';
  }
};

btn.addEventListener('click', async () => {
  const joke = await getDadJoke();
  h1.innerText = joke;
});