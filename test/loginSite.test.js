import { fazerLogin } from "../src/loginSite.js";

import assert from 'node:assert';

describe('Testando validando Login dos usuários no site', function () {
    it('Validar login com sucesso', function () {
        // Arrange (o que eu preciso para testar a função?)
        const emailValido = 'elton@gmail.com';
        const senhaValida = '12345';

        // Act
        const retornoDaFuncao = fazerLogin(emailValido, senhaValida);

        // Assert
        assert.equal(retornoDaFuncao, 'Login realizado com sucesso');
    });

    it('Validar login com credencial expirada', function () {
        // Arrange (o que eu preciso para testar a função?)
        const emailValido = 'julio@gmail.com';
        const senhaValida = '55555';

        // Act & Assert
        assert.throws(
            function (){ fazerLogin(emailValido, senhaValida) },
            { 
                message: 'Renove suas credenciais'
            }
        );
    });
    
    it('Validar login com usuário inexistente', function () {
        // Arrange (o que eu preciso para testar a função?)
        const emailInvalido = 'maria@gmail.com';
        const senhaInvalida = '12345';

        // Act
        const retornoDaFuncao = fazerLogin(emailInvalido, senhaInvalida);

        // Assert
        assert.equal(retornoDaFuncao, 'Usuário não encontrado.');
    });

    it('Validar login com senha incorreta', function () {
        // Arrange (o que eu preciso para testar a função?)
        const emailValido = 'elton@gmail.com';
        const senhaInvalida = '12346';

        // Act
        const retornoDaFuncao = fazerLogin(emailValido, senhaInvalida);

        // Assert
        assert.equal(retornoDaFuncao, 'Usuário não encontrado.');
    });
});