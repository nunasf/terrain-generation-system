# Guia de Execução do Projeto (Vite + npm)

Este projeto utiliza **JavaScript ES Modules** e é servido através do **Vite**.

## Passos para executar

### 1. Aceder à pasta do projeto
Abra o Terminal e navegue até à pasta do projeto onde se encontra o ficheiro `index.html`.

### 2. Inicializar npm (se ainda não existir package.json)
Se não existir ficheiro `package.json`, crie um:
```bash
npm init -y
```

### 3. Instalar dependências necessárias
Instale o Vite e bibliotecas utilizadas pelo projeto (por exemplo, **noisejs**, **dat.gui**, **cannon-es**):
```bash
npm install
npm install noisejs dat.gui cannon-es
```

### 4. Executar o servidor de desenvolvimento Vite
```bash
npx vite --host
```
O Vite irá indicar o endereço local (por exemplo [http://localhost:5173](http://localhost:5173)).

### 5. Abrir no navegador
Abra diretamente no navegador o link:  

[http://localhost:5173](http://localhost:5173)

---

## Notas
- Se tiver erros de resolução de dependências, confirme se está na **mesma pasta** onde correu `npm install`.  
- Pode ser necessário apagar a pasta `node_modules` e o `package-lock.json` e reinstalar:
```bash
rm -rf node_modules package-lock.json
npm install
```
- Para manter o projeto simples, pode também usar um **CDN** em vez de instalar via npm (ex.: `https://cdn.skypack.dev/noisejs`).

