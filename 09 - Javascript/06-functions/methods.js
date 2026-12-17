function makeStudent(name, age) {
    return {
        name: name,
        age: age,
        test_scores: [],
        average: function() {
            let l = this.test_scores.length;
            if (l > 0) {
                sum = 0;
                for (let i = 0; i < l; i++) {
                    sum += this.test_scores[i];
                }
                return sum / 2;
            }

            return -1;
        },
        studying: function () {
            console.log("Focus...")
        },
        doTest: function () {
            if (this.test_scores.length >= 2) {
                console.log("not permited")
                return
            }

            let x = Math.floor(Math.random() * 10) + 1;
            console.log(`test score: ${x}`)
            this.test_scores.push(x);
        }
        
    }
}

const student1 = makeStudent("Caua", 23);
student1.studying()
student1.doTest()
student1.doTest()
console.log(student1.average())