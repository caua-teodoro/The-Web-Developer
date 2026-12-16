function multiply (x, y) {
    return x * y;
}

function isShortsWeather(temperature) {
    if (temperature >= 75) {
        return true;
    }
    
    return false;
}

function lastElement(array) {
    if (array.length == 0) {
        return null
    }
    
    return array[array.length - 1]
}

function capitalize(text) {
    return text[0].toUpperCase() + text.slice(1).toLowerCase();
}