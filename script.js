const API_URL = 'https://jsonplaceholder.typicode.com';

const postsContainer = document.getElementById('postsContainer');
const deletePostResult = document.getElementById('deletePostResult');
const btnGetPosts = document.getElementById('btnGetPosts');
const btnDeletePost = document.getElementById('btnDeletePost');
const postIdToDelete = document.getElementById('postIdToDelete');

async function makeRequest(url, options = {}) {
    try {
        const response = await fetch(url, options);
        
        if (!response.ok) {
            throw new Error(`Erro: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Erro na requisição:', error);
        throw error;
    }
}

async function getPosts() {
    try {
        postsContainer.innerHTML = '<p class="loading">Carregando posts...</p>';
        const posts = await makeRequest(`${API_URL}/posts?_limit=5`);
        
        postsContainer.innerHTML = '';
        posts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.className = 'card';
            postElement.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
                <small>ID: ${post.id} | User ID: ${post.userId}</small>
            `;
            postsContainer.appendChild(postElement);
        });
    } catch (error) {
        postsContainer.innerHTML = `<p class="error">Erro ao buscar posts: ${error.message}</p>`;
    }
}

async function deletePost() {
    const postId = postIdToDelete.value.trim();
    
    if (!postId || postId < 1 || postId > 5) {
        deletePostResult.innerHTML = '<p class="error">Digite um ID válido</p>';
        return;
    }
    
    try {
        deletePostResult.innerHTML = '<p class="loading">Excluindo post...</p>';
        
        await makeRequest(`${API_URL}/posts/${postId}`, {
            method: 'DELETE'
        });
        
        deletePostResult.innerHTML = `<p class="success">Post ${postId} excluído com sucesso!</p>`;
        postIdToDelete.value = '';
    } catch (error) {
        deletePostResult.innerHTML = `<p class="error">Erro ao excluir: ${error.message}</p>`;
    }
}

btnGetPosts.addEventListener('click', getPosts);
btnDeletePost.addEventListener('click', deletePost);

postIdToDelete.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        deletePost();
    }
});