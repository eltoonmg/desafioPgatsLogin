import { fazerLogin } from "../src/loginSite.js";

import assert from 'node:assert';

describe('Testando Login', function () {
    it('Validar login com sucesso', function () {
        // Arrange (o que eu preciso para testar a função?)
        const emailValido = 'elton@gmail.com';
        const senhaValida = '12345';

        // Act
        const retornoDaFuncao = fazerLogin(emailValido, senhaValida);

        // Assert
        assert.equal(retornoDaFuncao, 'Login realizado com sucesso');
    });
});