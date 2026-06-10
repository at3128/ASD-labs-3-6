function generateAdir(n, seed, k) { //Матриця суміжності напрямленого графа
    srand(seed);

    const A = [];
    for (let i = 0; i < n; i++) {
        A[i] = [];
        for (let j = 0; j < n; j++) {
            A[i][j] = rand() * 2 * k >= 1 ? 1 : 0;
        }
    }
    return A;
}

function generateAundir(Adir) { //Матриця суміжності ненапрямленого графа
    const n = Adir.length;

    const A = [];
    for (let i = 0; i < n; i++) {
        A[i] = [];
        for (let j = 0; j < n; j++) {
            A[i][j] = 0;
        }
    }
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (Adir[i][j] === 1) {
                A[i][j] = 1;
                A[j][i] = 1;
            }
        }
    }
    return A;
}

function multiplyMatrices(A, B, n) { //Множення матриць n x n
    const C = [];
    for (let i = 0; i < n; i++) {
        C[i] = [];
        for (let j = 0; j < n; j++) {
            C[i][j] = 0;
            for (let k = 0; k < n; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }
    return C;
}

function buildReachability(A, n) { //Матриця досяжності (алгоритм Флойда-Воршала)
    const D = [];
    for (let i = 0; i < n; i++) {
        D[i] = [];
        for (let j = 0; j < n; j++) {
            D[i][j] = A[i][j];
        }
        D[i][i] = 1; //Кожна вершина досяжна сама з себе
    }
    for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (D[i][k] === 1 && D[k][j] === 1) {
                    D[i][j] = 1;
                }
            }
        }
    }
    return D;
}

function buildStrongConnectivity(reach, n) { //Матриця сильної зв'язності
    const S = [];
    for (let i = 0; i < n; i++) {
        S[i] = [];
        for (let j = 0; j < n; j++) {
            S[i][j] = reach[i][j] === 1 && reach[j][i] === 1 ? 1 : 0;
        }
    }
    return S;
}

function findComponents(S, n) { //Компоненти сильної зв'язності
    const visited = new Array(n).fill(false);
    const components = [];

    for (let i = 0; i < n; i++) {
        if (visited[i]) continue;
        const component = [];
        for (let j = 0; j < n; j++) {
            if (S[i][j] === 1) {
                component.push(j + 1);
                visited[j] = true;
            }
        }
        components.push(component);
    }
    return components;
}

function buildCondensation(components, A, n) { //Матриця суміжності графа конденсації
    const compOf = new Array(n).fill(0); //Номер компоненти для кожної вершини
    for (let c = 0; c < components.length; c++) {
        for (const v of components[c]) {
            compOf[v - 1] = c;
        }
    }

    const m = components.length;
    const condA = [];
    for (let i = 0; i < m; i++) {
        condA[i] = new Array(m).fill(0);
    }

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (A[i][j] === 1 && compOf[i] !== compOf[j]) {
                condA[compOf[i]][compOf[j]] = 1;
            }
        }
    }
    return condA;
}

function generateWeightMatrix(n, seed, Aundir) { //Матриця ваг для зваженого графа
    srand(seed); //Скидаємо seed до початкового значення

    const B = [];
    for (let i = 0; i < n; i++) {
        B[i] = [];
        for (let j = 0; j < n; j++) {
            B[i][j] = rand() * 2;
        }
    }

    const C = []; //C[i][j] = ceil(B[i][j] * 100 * Aundir[i][j])
    for (let i = 0; i < n; i++) {
        C[i] = [];
        for (let j = 0; j < n; j++) {
            C[i][j] = Math.ceil(B[i][j] * 100 * Aundir[i][j]);
        }
    }

    const D = []; //D[i][j] = 1 якщо C[i][j] > 0
    for (let i = 0; i < n; i++) {
        D[i] = [];
        for (let j = 0; j < n; j++) {
            D[i][j] = C[i][j] > 0 ? 1 : 0;
        }
    }

    const H = []; //H[i][j] = 1 якщо D[i][j] == D[j][i]
    for (let i = 0; i < n; i++) {
        H[i] = [];
        for (let j = 0; j < n; j++) {
            H[i][j] = D[i][j] === D[j][i] ? 1 : 0;
        }
    }

    //W - симетрична матриця ваг, рахуємо верхній трикутник і дзеркалимо
    const W = [];
    for (let i = 0; i < n; i++) {
        W[i] = new Array(n).fill(0);
    }
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const val = (D[i][j] + H[i][j]) * C[i][j];
            W[i][j] = val;
            W[j][i] = val;
        }
    }

    return W;
}
