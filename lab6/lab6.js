const VARIANT = 5329;
const N3 = 2;
const N4 = 9;
const N = 10 + N3;
const K = 1.0 - N3 * 0.01 - N4 * 0.005 - 0.05;

const Adir = generateAdir(N, VARIANT, K);
const Aundir = generateAundir(Adir);
const W = generateWeightMatrix(N, VARIANT, Aundir);
const positions = getVertexPositions(N, 600);

console.log('Матриця суміжності:', Aundir);
console.log('Матриця ваг:', W);

const weightedCtx = document.getElementById('weightedGraph').getContext('2d');
const mstCtx = document.getElementById('mstCanvas').getContext('2d');

//Малює зважений граф
function drawWeightedGraph(ctx) {
    ctx.clearRect(0, 0, 600, 600);
    for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
            if (W[i][j] > 0) {
                drawWeightedUndirEdge(ctx, positions[i].x, positions[i].y, positions[j].x, positions[j].y, W[i][j]);
            }
        }
    }
    for (let i = 0; i < N; i++) {
        drawVertex(ctx, positions[i].x, positions[i].y, i + 1);
    }
}

drawWeightedGraph(weightedCtx);

//Алгоритм Прима - повертає масив станів для покрокового відображення
function buildPrimSteps(weightMatrix, n) {
    const INF = Infinity;
    const inMST = new Array(n).fill(false);
    const minEdge = new Array(n).fill(INF); //Мінімальне ребро з кістяка до вершини
    const parent = new Array(n).fill(-1);
    const mstEdges = [];
    let totalWeight = 0;

    const steps = [];
    steps.push({ inMST: [...inMST], mstEdges: [], active: -1, totalWeight: 0 });

    minEdge[0] = 0; //Починаємо з вершини 0

    for (let iter = 0; iter < n; iter++) {
        //Знаходимо вершину з мінімальним ребром що ще не в кістяку
        let u = -1;
        for (let v = 0; v < n; v++) {
            if (!inMST[v] && minEdge[v] < INF) {
                if (u === -1 || minEdge[v] < minEdge[u]) u = v;
            }
        }

        if (u === -1) break; //Граф не зв'язний, більше вершин не досягти

        inMST[u] = true;
        if (parent[u] !== -1) {
            mstEdges.push([parent[u], u, weightMatrix[parent[u]][u]]);
            totalWeight += weightMatrix[parent[u]][u];
        }

        steps.push({ inMST: [...inMST], mstEdges: [...mstEdges], active: u, totalWeight });

        //Оновлюємо мінімальні ребра для сусідів u
        for (let v = 0; v < n; v++) {
            if (!inMST[v] && weightMatrix[u][v] > 0 && weightMatrix[u][v] < minEdge[v]) {
                minEdge[v] = weightMatrix[u][v];
                parent[v] = u;
            }
        }
    }

    return steps;
}

const primSteps = buildPrimSteps(W, N);

const lastStep = primSteps[primSteps.length - 1];
console.log('Сума ваг мінімального кістяка:', lastStep.totalWeight);

//Малює поточний стан алгоритму Прима
function drawPrimStep(step) {
    mstCtx.clearRect(0, 0, 600, 600);

    //Всі ребра сірим
    for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
            if (W[i][j] > 0) {
                drawWeightedUndirEdge(mstCtx, positions[i].x, positions[i].y, positions[j].x, positions[j].y, W[i][j], '#bbb');
            }
        }
    }

    //Ребра кістяка зеленим
    for (const [from, to, w] of step.mstEdges) {
        drawWeightedUndirEdge(mstCtx, positions[from].x, positions[from].y, positions[to].x, positions[to].y, w, '#2e7d32');
    }

    //Вершини: жовта - поточна, зелена - вже в кістяку, біла - невідвідана
    for (let i = 0; i < N; i++) {
        let color = 'white';
        if (step.active === i) color = '#ffcc00';
        else if (step.inMST[i]) color = '#a5d6a7';
        drawVertex(mstCtx, positions[i].x, positions[i].y, i + 1, color);
    }

    document.getElementById('weightInfo').textContent = 'Сума ваг: ' + step.totalWeight;
}

let currentStep = 0;
drawPrimStep(primSteps[0]);

document.getElementById('primBtn').addEventListener('click', () => {
    if (currentStep < primSteps.length - 1) currentStep++;
    drawPrimStep(primSteps[currentStep]);
});

document.getElementById('primReset').addEventListener('click', () => {
    currentStep = 0;
    drawPrimStep(primSteps[0]);
});
