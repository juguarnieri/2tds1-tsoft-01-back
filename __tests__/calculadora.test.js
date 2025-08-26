import { dividir, mulltiplicar, somar, subtrair } from "../src/calculadora.js";

describe("Calculadora", () => {
    test("Deve somar dois números corretamente", () => {
        //AAA
        //Arrange (preparar)
        const a = 2;
        const b = 3;

        //Act (Executar)

        const resultado = somar(a, b);

        //Assert (verificar)
        expect(resultado).toBe(5);
    });

        test("Deve subtrair dois números corretamente", () => {
        //AAA
        //Arrange 
        const a = 12
        const b = 6

        //Act
        const resultado = subtrair(a, b)

        //Assert
        expect(resultado).toBe(6)
    })

        test("Deve multiplicar dois números corretamente", () => {
        //AAA
        //Arrange 
        const a = 5
        const b = 6

        //Act
        const resultado = mulltiplicar(a, b)

        //Assert
        expect(resultado).toBe(30)
    })
        test("Deve dividir dois números corretamente", () => {
        //AAA
        //Arrange 
        const a = 30
        const b = 6

        //Act
        const resultado = dividir(a, b)

        //Assert
        expect(resultado).toBe(5)
    })

        test("Deve lançar erro ao dividir por zero", () => {
        expect(() => {
            dividir(10, 0);
        }).toThrow("Não é possível dividir por zero!")
    })
});