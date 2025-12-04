    const bcrypt = require('bcryptjs');
    const {PrismaClient} = require('@prisma/client');
    const prisma = new PrismaClient();
    const jwt=require('jsonwebtoken');
    const authService = {
        async register(data){
            const { nombre, email, password } = data;
            //encriptar la contraseña
            const datoencriptado = await bcrypt.hash(password, 10);
            const usuario =prisma.usuario.create({data:nombre, email, password:datoencriptado});
            return usuario;

        },
        async login(data) {
            const {email, password} = data;//=>1234
            const usuarioEncontrado= await prisma.usuario.findUnique({
                where:{email}
            }); //selecr * from usuario where=> nombre,email,password=>
            const desencriptado = await bcrypt.compare(password, usuarioEncontrado.password);
            if(desencriptado){
                return "credenciales incorrectas"
            }
            else{
                const token=jwt.sign({

                },
                {

                })
            }
        }
    };
    module.exports = authService;