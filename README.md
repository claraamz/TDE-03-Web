# 📘 Requisições HTTP com JavaScript – GET e DELETE

## 📌 **Descrição do Projeto**

Este projeto tem como objetivo consumir uma API pública utilizando JavaScript, explorando os métodos HTTP **GET** e **DELETE**, manipulando dados em **JSON** e exibindo os resultados na página.
Também foi utilizado **async/await** e tratamento de erros com **try/catch**.

---

## 🌐 **API Utilizada**

A API escolhida foi a **JSONPlaceholder**, uma API pública para testes.
Base URL:

```
https://jsonplaceholder.typicode.com
```

### Endpoints utilizados:

* **GET /posts**
  Busca uma lista de posts.

* **DELETE /posts/:id**
  Simula a exclusão de um post.

---

## 🚀 **Funcionalidades**

### 🔹 **1. GET – Buscar Posts**

* Retorna os **5 primeiros posts** da API.
* Exibe cada post dentro de um card com:

  * título
  * corpo
  * ID do post
  * ID do usuário

### 🔹 **2. DELETE – Excluir Post**

* O usuário informa o ID de um post.
* Uma requisição DELETE é enviada para:

  ```
  /posts/{id}
  ```
* A API responde com sucesso (mesmo sem deletar de verdade).
* A aplicação exibe uma mensagem indicando que o post foi excluído.

---

## 🧠 **Como Funciona o Código**

### ✔ **Async/Await**

Todas as requisições usam `async/await` para facilitar a leitura:

```javascript
const response = await fetch(url);
const data = await response.json();
```

### ✔ **Tratamento de Erros**

Implementado com:

* try/catch
* `response.ok`
* mensagens visuais de erro ou sucesso na página

### ✔ **Arquivos Separados**

O projeto é dividido em:

* `index.html` → Estrutura da página
* `style.css` → Estilização
* `script.js` → Lógica e requisições

---

## 📁 **Estrutura do Projeto**

```
/
├── index.html
├── script.js
└── style.css
```

---

## 🖼️ **Interface (Resumo)**

* Botão para carregar posts (GET)
* Campo para digitar ID
* Botão para excluir (DELETE)
* Cards com as informações da API
* Estilo simples e agradável

