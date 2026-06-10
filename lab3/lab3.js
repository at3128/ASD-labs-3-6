const VARIANT = 5329;
const N3 = 2;
const N4 = 9;

const N = 10 + N3;
const K = 1.0 - N3 * 0.02 - N4 * 0.005 - 0.25;

const Adir = generateAdir(N, VARIANT, K);
const Aundir = generateAundir(Adir);

const dirCanvas = document.getElementById('directedGraph');
const undirCanvas = document.getElementById('undirectedGraph');

const dirCtx = dirCanvas.getContext('2d');
const undirCtx = undirCanvas.getContext('2d');

const positions = getVertexPositions(N, 600);
console.log(positions);
console.log(Adir);
console.log(Aundir);

for (let i = 0; i < N; i++) { //Малює ребра направляного графа
    for (let j = 0; j < N; j++) {

        if (i !== j && Adir[i][j] === 1) {
            const curved = Adir[j][i] === 1;
            drawEdge(dirCtx, positions[i].x, positions[i].y, positions[j].x, positions[j].y, curved);
        } 
        else if (i === j && Adir[i][j] === 1) {
            drawSelfLoop(dirCtx, positions[i].x, positions[i].y, 300, 300);
        }
    }
}
for (let i = 0; i < N; i++) { //Малює вершини направляного графа
    drawVertex(dirCtx, positions[i].x, positions[i].y, i + 1);
}

for (let i = 0; i < N; i++) { //Малює ребра ненаправляного графа
    for (let j = 0; j < N; j++) {

        if (i === j && Aundir[i][j] === 1) {
            drawSelfLoop(undirCtx, positions[i].x, positions[i].y, 300, 300);
        }
        else if (i < j && Aundir[i][j] === 1) {
            drawUndirEdge(undirCtx, positions[i].x, positions[i].y, positions[j].x, positions[j].y);
        }
    }
}
for (let i = 0; i < N; i++) { //Малює вершини ненаправляного графа
    drawVertex(undirCtx, positions[i].x, positions[i].y, i + 1);
}