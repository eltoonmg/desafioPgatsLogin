const usuarios = [ 
    {
        id: '1',
        nome: 'Elton MAchado Gomes',
        email: 'elton@gmail.com',
        senha: '12345',
        expirado: false

    } ,
    {
        id: '2',
        nome: 'Julio de Lima',
        email: 'julio@gmail.com',
        senha: '55555',
        expirado: true

    }
]

export function fazerLogin(email, senha){

    

    for(let i = 0; i < usuarios.length; i++){

        //Validar usuário e senha
        if(usuarios.at(i).email == email && usuarios.at(i).senha == senha){
            
            //Validar se as crédenciais estão expiradas
             if (usuarios.at(i).expirado == true) {
                throw new Error('Renove suas credenciais')
            }
            
            return 'Login realizado com sucesso'
        }
    }
    return 'Usuário não encontrado.'
}