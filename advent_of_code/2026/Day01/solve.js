import { readFile } from "../../../utilities.js";

const example = readFile('/advent_of_code/2026/day01/example.txt')
const input = readFile('/advent_of_code/2026/day01/input.txt')

function solve1(input) {
    const map = new Map()

    input.forEach(el => {
        if(map.get(Number(el)) === undefined) {
            map.set(Number(el), 1)
        } else {
            map.set(Number(el), map.get(Number(el)) + 1)
        }
    })
    
    const newMap = Array.from(map).sort((a, b) => b[1] - a[1]);

    const sortedMap = new Map(newMap);

    const top3 = [...sortedMap.keys()].slice(0,3)

    const finalValue = top3.reduce((acc, current) => acc * current, 1)

    console.log(finalValue)
}

solve1(example)
solve1(input)

function solve2(input) {
    const map = new Map()

    input.forEach(el => {
        if(map.get(Number(el)) === undefined) {
            map.set(Number(el), 1)
        } else {
            map.set(Number(el), map.get(Number(el)) + 1)
        }
    })
    
    const newMap = Array.from(map).sort((a, b) => a[1] - b[1]);

    const sortedMap = new Map(newMap);

    const top3 = [...sortedMap.keys()].slice(0,3)

    const finalValue = top3.reduce((acc, current) => acc * current, 1)

    console.log(finalValue)
}

solve2(example)
solve2(input)