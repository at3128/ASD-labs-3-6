const VARIANT = 5329;
const N3 = 2;
const N4 = 9;

const N = 10 + N3;
const K = 1.0 - N3 * 0.01 - N4 * 0.01 - 0.3; //Коефіцієнт для першого графа

const Adir = generateAdir(N, VARIANT, K);
const Aundir = generateAundir(Adir);

const dirCanvas = document.getElementById('directedGraph');
const undirCanvas = document.getElementById('undirectedGraph');
const modCanvas = document.getElementById('modifiedGraph');
const CondCanvas = document.getElementById('condensationGraph');

const dirCtx = dirCanvas.getContext('2d');
const undirCtx = undirCanvas.getContext('2d');
const modCtx = modCanvas.getContext('2d');
const condCtx = CondCanvas.getContext('2d');

const positions = getVertexPositions(N, 600);

for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
        if (i === j && Adir[i][j] === 1) {
            drawSelfLoop(dirCtx, positions[i].x, positions[i].y, 300, 300);
        } else if (i !== j && Adir[i][j] === 1) {
            const curved = Adir[j][i] === 1;
            drawEdge(dirCtx, positions[i].x, positions[i].y, positions[j].x, positions[j].y, curved);
        }
    }
}
for (let i = 0; i < N; i++) {
    drawVertex(dirCtx, positions[i].x, positions[i].y, i + 1);
}

for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
        if (i === j && Aundir[i][j] === 1) {
            drawSelfLoop(undirCtx, positions[i].x, positions[i].y, 300, 300);
        } else if (i < j && Aundir[i][j] === 1) {
            drawUndirEdge(undirCtx, positions[i].x, positions[i].y, positions[j].x, positions[j].y);
        }
    }
}
for (let i = 0; i < N; i++) {
    drawVertex(undirCtx, positions[i].x, positions[i].y, i + 1);
}

//Частина 2: степені вершин
const outDeg = [];
const inDeg = [];

for (let i = 0; i < N; i++) {
    let out = 0;
    let inn = 0;
    for (let j = 0; j < N; j++) {
        out += Adir[i][j];
        inn += Adir[j][i];
    }
    outDeg.push(out);
    inDeg.push(inn);
}
console.log('Напівстепені виходу:', outDeg);
console.log('Напівстепені заходу:', inDeg);

const dirDeg = [];
for (let i = 0; i < N; i++) {
    dirDeg.push(outDeg[i] + inDeg[i]);
}

const undirDeg = [];
for (let i = 0; i < N; i++) {
    let deg = 0;
    for (let j = 0; j < N; j++) {
        deg += Aundir[i][j];
    }
    undirDeg.push(deg);
}
console.log('Степені directed:', dirDeg);
console.log('Степені undirected:', undirDeg);

const isRegularDir = dirDeg.every((d) => d === dirDeg[0]);
const isRegularUndir = undirDeg.every((d) => d === undirDeg[0]);

if (isRegularDir) {
    console.log('Directed граф регулярний, степінь', dirDeg[0]);
} else {
    console.log('Directed граф нерегулярний');
}

if (isRegularUndir) {
    console.log('Undirected граф регулярний, степінь:', undirDeg[0]);
} else {
    console.log('Undirected граф нерегулярний');
}

const pendantDir = [];
const isolatedDir = [];
const pendantUndir = [];
const isolatedUndir = [];

for (let i = 0; i < N; i++) {
    if (dirDeg[i] === 1) {
        pendantDir.push(i + 1);
    }
    if (dirDeg[i] === 0) {
        isolatedDir.push(i + 1);
    }
    if (undirDeg[i] === 1) {
        pendantUndir.push(i + 1);
    }
    if (undirDeg[i] === 0) {
        isolatedUndir.push(i + 1);
    }
}
console.log('Висячі вершини (directed);', pendantDir);
console.log('Ізольовані вершини (directed):', isolatedDir);
console.log('Висячі вершини (undirected):', pendantUndir);
console.log('Ізольовані вершини (undirected):', isolatedUndir);

//Частина 3: модифікований граф з новим коефіцієнтом
const K2 = 1.0 - N3 * 0.005 - N4 * 0.005 - 0.27;
const Adir2 = generateAdir(N, VARIANT, K2);

for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {

        if (i === j && Adir2[i][j] === 1) {
            drawSelfLoop(modCtx, positions[i].x, positions[i].y, 300, 300);
        } else if (i !== j && Adir2[i][j] === 1) {
            const curved = Adir2[j][i] === 1;
            drawEdge(modCtx, positions[i].x, positions[i].y, positions[j].x, positions[j].y, curved);
        }
    }
}
for (let i = 0; i < N; i++) {
    drawVertex(modCtx, positions[i].x, positions[i].y, i + 1);
}

//Частина 4: аналіз модифікованого графа
const outDeg2 = [];
const inDeg2 = [];

for (let i = 0; i < N; i++) {
    let out = 0;
    let inn = 0;
    for (let j = 0; j < N; j++) {
        out += Adir2[i][j];
        inn += Adir2[j][i];
    }
    outDeg2.push(out);
    inDeg2.push(inn);
}

console.log('Напівстепені виходу (modified):', outDeg2);
console.log('Напівстепені заходу (modified):', inDeg2);

const Adir2sq = multiplyMatrices(Adir2, Adir2, N);
const Adir2cb = multiplyMatrices(Adir2sq, Adir2, N);

console.log('A^2:', Adir2sq);
console.log('A^3:', Adir2cb);

console.log('Шляхи довжини 2:');
for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
        if (Adir2sq[i][j] > 0) {
            for (let k = 0; k < N; k++) {
                if (Adir2[i][k] === 1 && Adir2[k][j] === 1) {
                    console.log(`${i + 1} - ${k + 1} - ${j + 1}`);
                }
            }
        }
    }
}

console.log('Шляхи довжини 3:');
for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
        if (Adir2cb[i][j] > 0) {
            for (let k1 = 0; k1 < N; k1++) {
                for (let k2 = 0; k2 < N; k2++) {
                    if (Adir2[i][k1] === 1 && Adir2[k1][k2] === 1 && Adir2[k2][j] === 1) {
                        console.log(`${i + 1} - ${k1 + 1} - ${k2 + 1} - ${j + 1}`);
                    }
                }
            }
        }
    }
}

const reach = buildReachability(Adir2, N); //Матриця досяжності
console.log('Матриця досяжності:', reach);

const strong = buildStrongConnectivity(reach, N); //Матриця сильної зв'язності
console.log('Матриця сильної зв\'язності:', strong);

const components = findComponents(strong, N);
console.log('Компоненти сильної зв\'язності:');
components.forEach((comp, idx) => console.log(`Компонента ${idx + 1}:`, comp));


const condA = buildCondensation(components, Adir2, N);
console.log('Матриця конденсації:', condA);

const m = components.length;
const condPositions = getVertexPositions(m, 600);

for (let i = 0; i < m; i++) {
    for (let j = 0; j < m; j++) {
        if (i === j && condA[i][j] === 1) {
            drawSelfLoop(condCtx, condPositions[i].x, condPositions[i].y, 300, 300);
        } else if (i !== j && condA[i][j] === 1) {
            const curved = condA[j][i] === 1;
            drawEdge(condCtx, condPositions[i].x, condPositions[i].y, condPositions[j].x, condPositions[j].y, curved);
        }
    }
}
for (let i = 0; i < m; i++) {
    drawVertex(condCtx, condPositions[i].x, condPositions[i].y, i + 1);
}