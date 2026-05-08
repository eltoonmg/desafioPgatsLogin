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
        if(usuarios.at(i).email == email && usuarios.at(i).senha == senha){
            return 'Login realizado com sucesso'
        }
    }
}