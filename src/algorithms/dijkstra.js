// Performs Dijkstra's algorithm; returns *all* nodes in the order
// in which they were visited. Also makes nodes point back to their
// previous node, effectively allowing us to compute the shortest path
// by backtracking from the finish node. 
// 1. Start the Algorithm
export function dijkstra(grid, startNode, finishNode)
//You give it a grid, startNode, and finishNode. 
{
  const visitedNodesInOrder = [];//First it visits cell A → then B → then C...
  startNode.distance = 0; //You set startNode.distance = 0 because the distance from start to itself is 0.
  const unvisitedNodes = getAllNodes(grid);//It collects all nodes (cells) in the grid into one list: unvisitedNodes.


  while (!!unvisitedNodes.length) //Sort all unvisited nodes by distance (closest first).
  {
    sortNodesByDistance(unvisitedNodes);//Pick the closest node (least distance from start).

    const closestNode = unvisitedNodes.shift();//eg 12345 to 2345 ,1 into closet node


    // If we encounter a wall, we skip it.
    if (closestNode.isWall) continue;

    // If the closest node is at a distance of infinity,
    // we must be trapped and should therefore stop.
    if (closestNode.distance === Infinity) return visitedNodesInOrder;

    closestNode.isVisited = true;//Mark the node as visited.


    visitedNodesInOrder.push(closestNode);//Add it to visitedNodesInOrder (to visualize the search)

    if (closestNode === finishNode) return visitedNodesInOrder;//If it’s the finish node, you're done → return the list.
    updateUnvisitedNeighbors(closestNode, grid);//distance = currentNode.distance + 1
  }
}


//minus a to b smallest
function sortNodesByDistance(unvisitedNodes) {
  unvisitedNodes.sort((nodeA, nodeB) => nodeA.distance - nodeB.distance);
}


//d+1
function updateUnvisitedNeighbors(node, grid) {
  const unvisitedNeighbors = getUnvisitedNeighbors(node, grid);
  for (const neighbor of unvisitedNeighbors) {
    neighbor.distance = node.distance + 1;
    neighbor.previousNode = node;
  }
}


//For each node, check top, bottom, left, and right neighbors. return
function getUnvisitedNeighbors(node, grid) {
  const neighbors = [];
  const { col, row } = node;
  if (row > 0) neighbors.push(grid[row - 1][col]);
  if (row < grid.length - 1) neighbors.push(grid[row + 1][col]);
  if (col > 0) neighbors.push(grid[row][col - 1]);
  if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1]);
  return neighbors.filter(neighbor => !neighbor.isVisited);
}


//sort easy 2d into 1d
function getAllNodes(grid) {
  const nodes = [];
  for (const row of grid) {
    for (const node of row) {
      nodes.push(node);
    }
  }



  return nodes;
}

//track down finishNode ← previous ← previous ← ... ← startNode
//remember which node they came from using previousNode.
export function getNodesInShortestPathOrder(finishNode) {
  const nodesInShortestPathOrder = [];
  let currentNode = finishNode;
  while (currentNode !== null) {
    nodesInShortestPathOrder.unshift(currentNode);
    currentNode = currentNode.previousNode;
  }
  return nodesInShortestPathOrder;
}
