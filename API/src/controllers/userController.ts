import { Request, Response } from "express";
import { PrismaClient } from "../generated/prisma/client";
import md5 from "md5";
import { get } from "http";
import { generateToken, isPassword } from "../token";

const prismaDB = new PrismaClient();

async function createUser(req: Request, res: Response) {
  try {
    const user = await prismaDB.users.create({
      data: {
        name: req.body.name,
        email: req.body.email,
        password: String(
          md5(
            req.body.password,
            process.env.SECRET as string & { asBytes: true }
          )
        ),
      },
    });

    return res.status(201).json({ Message: "Success!!", user });
  } catch (error) {
    return res.status(400).json({ Message: "ERROR!!", error });
  }
}

async function getUsers(req: Request, res: Response) {
  try {
    const data = await prismaDB.users.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
    });

    return res.status(201).json(data);
  } catch (error) {
    return res.status(400).json({ Message: "ERROR!!", error });
  }
}

async function updateUser(req: Request, res: Response) {
  try {
    const user = await prismaDB.users.update({
      where: { id: req.params.id },
      data: {
        name: req.body.name,
        email: req.body.email,
        password: String(
          md5(
            req.body.password,
            process.env.SECRET as string & { asBytes: true }
          )
        ),
      },
    });

    return res.status(201).json({ Message: "Updated", user });
  } catch (error) {
    return res.status(400).json({ Message: "ERROR!!", error });
  }
}

async function deleteUser(req: Request, res: Response) {
  try {
    await prismaDB.users.delete({
      where: { id: req.params.id },
    });

    return res.status(201).json({ Message: "Usuario deletado!!" });
  } catch (error) {
    return res.status(400).json({ Message: "ERROR!!", error });
  }
}

// async function Login(req: Request, res: Response) {
//   try {
//     const dados = { email: req.body.email, password: req.body.password };

//     const data = await prismaDB.users.findUnique({
//       where: {
//         email: req.body.email,

//         password: String(
//           md5(
//             req.body.password,
//             process.env.SECRET as string & { asBytes: true }
//           )
//         ),
//       },
//     });

//     if (!data) {
//       return res.status(201).json({ Message: "Email ou senha invalidos!!" });
//     }

//     const token = await generateToken(dados);

//     console.log(data);

//     // const dados = { token, token };

//     return res.status(200).json(data);
//   } catch (error) {
//     return res.status(400).json({ Message: "ERROR!!", error });
//   }
// }

async function Login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    const data = await prismaDB.users.findFirst({
      where: {
        email: req.body.email,
        password: String(
          md5(
            req.body.password,
            process.env.SECRET as string & { asBytes: true }
          )
        ),
      },
    });

    if (!data)
      return res.status(400).send({ msg: "Email or password invalid!!" });

    const token = await generateToken(data);

    return res.status(201).json({ msg: "User created well!!", data, token });
  } catch (error) {
    return res.status(400).json({ msg: "ERROR!!!", error });
  }
}

export default { createUser, Login, getUsers, updateUser, deleteUser };
