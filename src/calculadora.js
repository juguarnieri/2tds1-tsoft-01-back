// Função simples para testar soma 

export function somar(a, b) {
    return a + b;
}

export function subtrair(a, b) {
    return a-b
}

export function mulltiplicar(a, b) {
    return a*b
}

export function dividir(a, b) {
    if (b == 0){
        throw new Error("Não é possível dividir por zero!")
    }

    return a/b
}
