document.querySelector('[data-nav="home"]')?.classList.add('active');
const loginModal=document.getElementById('loginModal');const payModal=document.getElementById('payModal');
document.querySelectorAll('#loginBtn').forEach(b=>b.addEventListener('click',()=>loginModal?.classList.add('open')));
document.querySelectorAll('.buy').forEach(b=>b.addEventListener('click',()=>payModal?.classList.add('open')));
document.querySelectorAll('.modal .close,.modal .backdrop').forEach(b=>b.addEventListener('click',()=>b.closest('.modal').classList.remove('open')));
