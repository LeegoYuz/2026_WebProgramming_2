// 여러 페이지에서 같이 쓰는 함수

// users: 회원 목록
// usersname: 로그인한 아이디
// isLoggedIn: 'true'이면 로그인 상태
// myReviews: 사용자들이 작성한 리뷰 목록
// likedReviews_아이디: 그 아이디가 좋아요 누른 리뷰 id 목록

function isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// 로그인한 회원 정보 가져오기 (로그인 안 했으면 null)
function getLoginUser() {
    if (!isLoggedIn()) return null;
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const username = localStorage.getItem('username');
    return users.find(user => user.username === username) || null;
}

function logout() {
    localStorage.removeItem('username');
    localStorage.removeItem('isLoggedIn');
    alert('로그아웃 되었습니다.');
    location.href = '02_베리티켓_index.html';
}

function getLikedIds() {
    if (!isLoggedIn()) return [];
    const key = 'likedReviews_' + localStorage.getItem('username');
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveLikedIds(likedIds) {
    const key = 'likedReviews_' + localStorage.getItem('username');
    localStorage.setItem(key, JSON.stringify(likedIds));
}

// 좋아요 수 = 원래 좋아요 + 내가 누른 1
function likeCount(review, likedIds) {
    return review.likes + (likedIds.includes(review.id) ? 1 : 0);
}

// 좋아요가 많은 리뷰 3개의 id (HOT 리뷰)
function getHotIds(reviews, likedIds) {
    return reviews.slice()   // 원본 순서는 그대로 두고 복사본을 정렬
        .sort((a, b) => likeCount(b, likedIds) - likeCount(a, likedIds))
        .slice(0, 3)
        .map(review => review.id);
}

// 데이터 불러오기
function getMyReviews() {
    return JSON.parse(localStorage.getItem('myReviews')) || [];
}

export function loadData() {
    return fetch('./02_베리티켓_reviews.json')
        .then(response => {
            if (!response.ok) throw new Error('HTTP ' + response.status);
            return response.json();
        })
        .then(data => {
            data.reviews = data.reviews.concat(getMyReviews());
            return data;
        });
}

function findShow(shows, id) {
    return shows.find(show => show.id === id) || { typeLabel: '', title: '알 수 없는 작품', poster: '' };
}

function escapeHtml(text) {
    return String(text)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;');
}

function makeStars(rating){
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
}

function formatDate(date){
    return date.replaceAll('-', '.');
}

function todayString(){
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return now.getFullYear() + '-' + month + '-' + day;
}

function maskUsername(username){
    return username.slice(0, 3) + '*****';
}
function reviewItemHtml(review, show, likedIds, options = {}) {
    const poster = show.poster
        ? `<img src="${show.poster}" alt="${escapeHtml(show.title)} 포스터" class="thumbnail">` : '';
    const hot = options.hot ? ' <span class="hot-badge">HOT</span>' : '';
    const photo = review.photo
        ? `<img src="${review.photo}" alt="${escapeHtml(review.photoAlt || '리뷰 사진')}" class="review-photo">` : '';
    const oneline = review.oneline ? `<p class="oneline">${escapeHtml(review.oneline)}</p>` : '';
    const moreBtn = review.content.length > 150 ? '<button type="button" class="more-btn">더보기</button>' : '';
    const checked = likedIds.includes(review.id) ? 'checked' : '';
    const deleteBtn = options.deleteBtn
        ? `<button type="button" class="delete-btn" data-id="${review.id}">삭제</button>` : '';

    return `
        <article class="review-item">
            <div class="review-header">
                ${poster}
                <div>
                    <p class="category">${show.typeLabel} · ${escapeHtml(show.title)}${hot}</p>
                    <p class="meta"><span class="rating">${makeStars(review.rating)} ${review.rating.toFixed(1)}</span>
                        · ${escapeHtml(review.user)} · ${formatDate(review.date)}</p>
                </div>
            </div>
            ${photo}
            ${oneline}
            <p class="rcontent">${escapeHtml(review.content)}</p>
            ${moreBtn}
            <div class="review-bottom">
                <label class="like">
                    <input type="checkbox" data-id="${review.id}" ${checked}> ♥ 좋아요
                    <b class="like-count">${likeCount(review, likedIds)}</b>
                </label>
                ${deleteBtn}
            </div>
        </article>`;
}

// 로그인/회원가입 버튼
function setupHeader() {
    const box = document.querySelector('.header-others');
    if (!box) return;
    box.innerHTML = '';

    if (isLoggedIn()) {
        addHeaderButton(box, '마이페이지', () => location.href = '02_베리티켓_mypage.html');
        addHeaderButton(box, '로그아웃', logout);
    } else {
        addHeaderButton(box, '로그인', () => location.href = '02_베리티켓_login.html');
        addHeaderButton(box, '회원가입', () => location.href = '02_베리티켓_signup.html');
    }
}

function addHeaderButton(box, text, onClick) {
    const button = document.createElement('button');
    button.textContent = text;
    button.addEventListener('click', onClick);
    box.appendChild(button);
}

// 공연 카드 그리는 함수
import { createProductCard } from './02_베리티켓_components.js';
function renderProductList(container, products) {
    container.innerHTML =
        products.map(createProductCard).join('');
}
