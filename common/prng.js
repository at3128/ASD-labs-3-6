let _seed = 0;

function srand(seed) {
    _seed = seed;
}
function rand() {
    _seed = (_seed * 9301 + 49297) % 233280;
    return _seed / 233280; //Повертає число від 0 до 1
}