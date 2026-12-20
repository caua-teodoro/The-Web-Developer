/**
 * JSON
 *  Javascript Object Notation
 */

const jsonString = '{"id":42,"name":"Ana Silva","active":true,"roles":["admin","editor"]}';

const parseData = JSON.parse(jsonString);

console.log(parseData.name);

const dog = {
    breed: 'lab',
    color: 'black',
    age: 4,
    isAlive: true,
    owner: undefined
}

console.log(JSON.stringify(dog));