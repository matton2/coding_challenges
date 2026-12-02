import fs from 'fs'
import path from 'path'

const __dirname = path.resolve()

export function readFile(file) {
    const input = fs
	.readFileSync(path.join(__dirname, file), 'utf8')
	.toString()
	.trim()
	.split('\n');

    return(input)
}

export function lookAroundAndCount(grid, row, col, includeDiagonals = false, symbol) {
	let numberOfRows = grid.length
	let numberOfCols = grid[0].length
	let orthogonals = [
		[-1,0],  //up
		[1,0], // down
		[0,1], // right
		[0,-1] // left 
	]
	let diagonals = [
		[-1,-1],
		[-1,1],
		[1,-1],
		[1,1]
	]
	let directions = includeDiagonals ? orthogonals.concat(diagonals) :orthogonals
	let totalCount = 0
	directions.forEach(direction => {
		let newRow = row + direction[0]
		let newCol = col + direction[1]
		if(newRow >=0 && newRow < numberOfRows && newCol >=0 && newCol < numberOfCols) {
			let neighbor = grid[newRow][newCol]
			if (symbol === neighbor) totalCount+=1
		}

	})
	return totalCount
}
// We create a class for the graph
export class Graph{
    // The graph has only one property which is the adjacency list
    constructor() {
        this.adjacencyList = {}
    }
    // The addNode method takes a node value as parameter and adds it as a key to the adjacencyList if it wasn't previously present
    addNode(node) {
        if (!this.adjacencyList[node]) this.adjacencyList[node] = []
    }
    // The addConnection takes two nodes as parameters, and it adds each node to the other's array of connections.
    addConnection(node1,node2) {
        this.adjacencyList[node1].push(node2)
        this.adjacencyList[node2].push(node1)
    }
    // The removeConnection takes two nodes as parameters, and it removes each node from the other's array of connections.
    removeConnection(node1,node2) {
        this.adjacencyList[node1] = this.adjacencyList[node1].filter(v => v !== node2)
        this.adjacencyList[node2] = this.adjacencyList[node2].filter(v => v !== node1)
    }
    // The removeNode method takes a node value as parameter. It removes all connections to that node present in the graph and then deletes the node key from the adj list.
    removeNode(node){
        while(this.adjacencyList[node].length) {
            const adjacentNode = this.adjacencyList[node].pop()
            this.removeConnection(node, adjacentNode)
        }
        delete this.adjacencyList[node]
    }
}