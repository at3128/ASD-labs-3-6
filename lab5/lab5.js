const VARIANT = 5329;
const N3 = 2;
const N4 = 9;
const N = 10 + N3;
const K = 1.0 - N3 * 0.01 - N4 * 0.005 - 0.15;

const Adir = generateAdir(N, VARIANT, K);
const positions = getVertexPositions(N, 600);

console.log('Матриця суміжності:', Adir);

//Перша невідвідана вершина з вихідними ребрами
function getStart(A, visited, n) {
    for (let i = 0; i < n; i++) {
        if (!visited[i]) {
            for (let j = 0; j < n; j++) {
                if (A[i][j] === 1) return i;
            }
        }
    }
    return -1;
}

//BFS - повертає масив станів для покрокового відображення
function buildBfsSteps(A, n) {
    const steps = [];
    const visited = new Array(n).fill(false);
    const treeEdges = [];

    steps.push({ visited: [...visited], treeEdges: [], active: -1 });

    let start = getStart(A, visited, n);
    while (start !== -1) {
        const queue = [start];
        visited[start] = true;

        while (queue.length > 0) {
            const v = queue.shift();
            for (let j = 0; j < n; j++) {
                if (A[v][j] === 1 && !visited[j]) {
                    visited[j] = true;
                    treeEdges.push([v, j]);
                    queue.push(j);
                }
            }
            steps.push({ visited: [...visited], treeEdges: [...treeEdges], active: v });
        }
        start = getStart(A, visited, n);
    }

    return steps;
}

//DFS - повертає масив станів для покрокового відображення
function buildDfsSteps(A, n) {
    const steps = [];
    const visited = new Array(n).fill(false);
    const treeEdges = [];

    steps.push({ visited: [...visited], treeEdges: [], active: -1 });

    function visit(v, parent) {
        visited[v] = true;
        if (parent !== -1) treeEdges.push([parent, v]);
        steps.push({ visited: [...visited], treeEdges: [...treeEdges], active: v });
        for (let j = 0; j < n; j++) {
            if (A[v][j] === 1 && !visited[j]) {
                visit(j, v);
            }
        }
    }

    let start = getStart(A, visited, n);
    while (start !== -1) {
        visit(start, -1);
        start = getStart(A, visited, n);
    }

    return steps;
}

const bfsSteps = buildBfsSteps(Adir, N);
const dfsSteps = buildDfsSteps(Adir, N);

//Порядок обходу і матриці дерев
const bfsOrder = bfsSteps.slice(1).map(s => s.active + 1);
const dfsOrder = dfsSteps.slice(1).map(s => s.active + 1);
console.log('BFS порядок обходу:', bfsOrder);
console.log('DFS порядок обходу:', dfsOrder);

const bfsTreeMatrix = Array.from({ length: N }, () => new Array(N).fill(0));
for (const [from, to] of bfsSteps[bfsSteps.length - 1].treeEdges) {
    bfsTreeMatrix[from][to] = 1;
}

const dfsTreeMatrix = Array.from({ length: N }, () => new Array(N).fill(0));
for (const [from, to] of dfsSteps[dfsSteps.length - 1].treeEdges) {
    dfsTreeMatrix[from][to] = 1;
}

console.log('Матриця дерева BFS:', bfsTreeMatrix);
console.log('Матриця дерева DFS:', dfsTreeMatrix);

//Малює поточний стан обходу
function drawStep(ctx, step) {
    ctx.clearRect(0, 0, 600, 600);

    //Всі ребра сірим
    for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
            if (i === j && Adir[i][j] === 1) {
                drawSelfLoop(ctx, positions[i].x, positions[i].y, 300, 300);
            } else if (i !== j && Adir[i][j] === 1) {
                const curved = Adir[j][i] === 1;
                drawEdge(ctx, positions[i].x, positions[i].y, positions[j].x, positions[j].y, curved, '#bbb');
            }
        }
    }

    //Ребра дерева обходу синім
    for (const [from, to] of step.treeEdges) {
        drawEdge(ctx, positions[from].x, positions[from].y, positions[to].x, positions[to].y, false, '#1565c0');
    }

    //Вершини: жовта - поточна, блакитна - відвідана, біла - невідвідана
    for (let i = 0; i < N; i++) {
        let color = 'white';
        if (step.active === i) color = '#ffcc00';
        else if (step.visited[i]) color = '#90caf9';
        drawVertex(ctx, positions[i].x, positions[i].y, i + 1, color);
    }
}

const bfsCtx = document.getElementById('bfsCanvas').getContext('2d');
const dfsCtx = document.getElementById('dfsCanvas').getContext('2d');

let bfsStep = 0;
let dfsStep = 0;

drawStep(bfsCtx, bfsSteps[0]);
drawStep(dfsCtx, dfsSteps[0]);

document.getElementById('bfsBtn').addEventListener('click', () => {
    if (bfsStep < bfsSteps.length - 1) bfsStep++;
    drawStep(bfsCtx, bfsSteps[bfsStep]);
});

document.getElementById('bfsReset').addEventListener('click', () => {
    bfsStep = 0;
    drawStep(bfsCtx, bfsSteps[0]);
});

document.getElementById('dfsBtn').addEventListener('click', () => {
    if (dfsStep < dfsSteps.length - 1) dfsStep++;
    drawStep(dfsCtx, dfsSteps[dfsStep]);
});

document.getElementById('dfsReset').addEventListener('click', () => {
    dfsStep = 0;
    drawStep(dfsCtx, dfsSteps[0]);
});
