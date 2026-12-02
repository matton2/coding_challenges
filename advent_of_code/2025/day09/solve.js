import { readFile } from "../../../utilities.js";

const example = readFile('/advent_of_code/2025/day09/example.txt').map(line => line.split(',')).map(el => el.map(Number))
const input = readFile('/advent_of_code/2025/day09/input.txt').map(line => line.split(',')).map(el => el.map(Number))

const findArea = (s1, s2) => {
    let l = Math.abs(s1[0]-s2[0])+1
    let w = Math.abs(s1[1]-s2[1])+1
    return l*w
}

function solve1(input) {
    let squares = []
    input.forEach((square1,index) => {
        if(index === input.length -1) {
            return
        }
         input.slice(index+1, input.length).forEach((square2,otherIndex) => {
            if(square1 !== square2) {
                squares.push({square1: square1, square2: square2, area: findArea(square1, square2)})
            }
        })
    })
    squares.sort((a,b) => b.area - a.area)

    return(squares[0].area)
}

let startSolve1 = performance.now();
console.log(solve1(example))
console.log(solve1(input))
let endSolve1 = performance.now();
console.log(`Solve 1 Execution time: ${endSolve1 - startSolve1} milliseconds`);

function solve2(input) {
    let squares = []
    let grid = []
    input.forEach((square1,index) => {
        let square2 = index === input.length -1 ? input[0] :input[index+1]      
        grid.push(square1)
        //grid.push(square2)
            if(square1[0] === square2[0]) {
                let x = square1[0]
                let y = Math.min(square1[1], square2[1])
                let distance = Math.abs(square1[1] - square2[1])-1
                for(let i = 1; i <= distance; i++ ) {
                    grid.push([x,y+i])
                }
            } else if(square1[1] === square2[1]) {
                let y = square1[1]
                let x = Math.min(square1[0], square2[0])
                let distance = Math.abs(square1[0] - square2[0])-1
                for(let i = 1; i <= distance; i++ ) {
                    grid.push([x+i,y])
                }
            }
        
    })
    grid.sort((a,b) => a[1]-b[1] || a[0]-b[0])
    grid.forEach((square1,index) => {
        if(index === grid.length -1) {
            return
        }
         grid.slice(index+1, grid.length).forEach((square2,otherIndex) => {
            // i need to make sure all 4 corners on on the grid
            let oppCorner1 = [square1[0], square2[1]]
            let oppCouner2 = [square1[1], square2[0]]
            // i need to check to see if the grid contains all 4 corners
            let allCorners = [square1, square2, oppCorner1, oppCouner2]
            const containsAll = allCorners.every(targetItem => 
                grid.some(mainItem => JSON.stringify(mainItem) === JSON.stringify(targetItem))
            );

            if(containsAll) {
                squares.push({square1: square1, square2: square2, area: findArea(square1, square2)})
            }
        })
    })

    squares.sort((a,b) => b.area - a.area)

    return(squares)
}

let startSolve2 = performance.now();
console.log(solve2(example))
//console.log(solve2(input))
let endSolve2 = performance.now();
console.log(`Solve 2 Execution time: ${endSolve2 - startSolve2} milliseconds`);