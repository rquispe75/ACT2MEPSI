function calcularCondicion(notas, tieneBonus) {
    if (notas.length === 0) return "SIN NOTAS";

    const suma = notas.reduce((acc, nota) => acc + nota, 0);
    let promedio = suma / notas.length;

    if (tieneBonus && promedio >= 4) {
        promedio += 1;
    }

    if (promedio > 10) {
        promedio = 10;
    }

    if (promedio >= 7) {
        return "PROMOCIONA";
    } else if (promedio >= 4) {
        return "EXAMEN";
    } else {
        return "RECURSA";
    }
}

console.log(calcularCondicion([7, 7, 7], false)); // "PROMOCIONA"
console.log(calcularCondicion([6, 6, 6], true));  // "PROMOCIONA" (6 + 1 = 7)
console.log(calcularCondicion([3, 3, 3], true));  // "RECURSA" (Bonus no aplica)
console.log(calcularCondicion([10, 10], true));   // "PROMOCIONA" (Límite 10)