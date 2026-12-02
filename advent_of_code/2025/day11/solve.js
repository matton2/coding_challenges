import { readFile, Graph } from "../../../utilities.js";

const example = readFile('/advent_of_code/2025/day11/example.txt')
const example2 = readFile('/advent_of_code/2025/day11/example2.txt')
const input = readFile('/advent_of_code/2025/day11/input.txt')

const howManyPaths = (graph, node) => {
    if(graph[node][0] === 'out') {
        return 1
    }  
    let children = graph[node]
    if (!children || children.length === 0) {
        return 0
    } else {
        let sum = 0
        children.forEach(n => {
            sum += howManyPaths(graph, n)
        })
        return sum
    }
    
}

function solve1(input) {
    const graph = {}
    input.forEach(line => {
        let split = line.split(':')
        let node = split[0]
        graph[node] = []
        split[1].trimStart().split(' ').forEach(edge => {
            graph[node].push(edge)
        })
    })
    let totalPaths = howManyPaths(graph, 'you')
    return totalPaths
}

let startSolve1 = performance.now();
console.log(solve1(example))
console.log(solve1(input))
let endSolve1 = performance.now();
console.log(`Solve 1 Execution time: ${endSolve1 - startSolve1} milliseconds`);

const howManyPaths2 = (graph, node, a, b, hasA, hasB) => {
    console.log(node)
    if (node === a) hasA = true
    if (node === b) hasB = true
    if(graph[node][0] === 'out') {
        if(hasA && hasB) {
            return 1
        } else {
            return 0
        }      
    }  
    let children = graph[node]
    if (!children || children.length === 0) {
        return 0
    } else {
        let sum = 0     
        children.forEach(n => {         
            sum += howManyPaths2(graph, n, a, b, hasA, hasB)
        })
        return sum
    }
    
}

function solve2(input) {
    const graph = {}
    input.forEach(line => {
        let split = line.split(':')
        let node = split[0]
        graph[node] = []
        split[1].trimStart().split(' ').forEach(edge => {
            graph[node].push(edge)
        })
    })
    let totalPaths = howManyPaths2(graph, 'svr', 'dac', 'fft', false, false)
    return totalPaths
}

let startSolve2 = performance.now();
console.log(solve2(example2))
console.log(solve2(input))
let endSolve2 = performance.now();
console.log(`Solve 2 Execution time: ${endSolve2 - startSolve2} milliseconds`);
