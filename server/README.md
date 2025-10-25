## Instalaciones

- express: Nos ayuda con la interaccion hacia la BD(BD en MongoDB)
- mongoos: Nos permite la conexion con la BD
- cors: Nos permite darle permisos a las cabeceras y evitar los errores de cors
- zod: Realizar validaciones de los inputs
  ``` bash
  npm i express mongoose cors zod**
  ```
  
## Instalación de dependencias de desarrollo
  ``` bash
  npm i -D typescript ts-node ts-node-dev @types/node @types/express @types/cors nodemon
```

## Configurar typescript
1. Crear un archivo tsconfig.json
2. Configurar el archivo
### 📄 tsconfig.json
Configuración recomendada de TypeScript:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": [
    "src/**/*.ts"
  ],
  "exclude": [
    "node_modules"
  ]
}
```

## Configurar nodemon
1. Crear un archivo nodemon.json 
2. Configurar el archivo
### 📄 nodemon.json
```json
{
  "watch": [
    "src"
  ],
  "ext": "ts",
  "ignore": [
    "src/**/*.spec.ts"
  ],
  "exec": "node --env-file=.env -r ts-node/register/transpile-only src/server.ts"
}
```
### En el fichero 📄 package.json
```json
{
  "scripts": {
    "dev": "nodemon",
    "build": "tsc -p tsconfig.json",
    "start": "nodemon --env-file=.env dist/server.js"
  }
}
```

## Configuración de la base de datos
```mongodb+srv://mean:mean123MEAN@cluster0.7obkf9c.mongodb.net/library```