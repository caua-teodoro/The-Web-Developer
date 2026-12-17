function outer() {
    let heroes = ['Black Panther', 'Batman', 'Superman'];
    
    function inner() {
        for(let hero of heroes) {
            console.log(`${hero}, please save me.`)
        }
    }
    inner()
}

outer()