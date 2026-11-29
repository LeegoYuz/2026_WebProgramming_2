const hotListBox = document.getElementById('hot-review-list');
const hotPopupBody = document.getElementById('hot-popup-body');

loadData()
    .then(data => {
        const likedIds = getLikedIds();
        const hotIds = getHotIds(data.reviews, likedIds);
        const hotReviews = hotIds.map(id => data.reviews.find(review => review.id === id));

        // 메인에 보이는 카드 3개 (누르면 #hot1, #hot2, #hot3 팝업이 열림)
        hotListBox.innerHTML = hotReviews.map((review, index) => {
            const show = findShow(data.shows, review.showId);
            const oneline = review.oneline || review.content.slice(0, 20);
            const preview = review.content.length > 60 ? review.content.slice(0, 60) + '…' : review.content;
            return `
                <a href="#hot${index + 1}" class="hot-review-item">
                    <div class="review-header">
                        <img src="${show.poster}" alt="${escapeHtml(show.title)} 포스터" class="thumbnail">
                        <div class="review">
                            <h2 class="rmain">${escapeHtml(oneline)}</h2>
                            <p class="rcontent">${escapeHtml(review.user)}</p>
                            <p class="rating">${makeStars(review.rating)} (${review.rating.toFixed(1)})</p>
                        </div>
                    </div>
                    <div class="review">
                        <p class="rcontent">${escapeHtml(preview)}</p>
                    </div>
                </a>`;
        }).join('');

        // 팝업 안의 리뷰 전체 내용
        hotPopupBody.innerHTML = hotReviews.map((review, index) => {
            const show = findShow(data.shows, review.showId);
            const oneline = review.oneline || review.content.slice(0, 20);
            const photo = review.photo
                ? `<img src="${review.photo}" alt="${escapeHtml(review.photoAlt || '리뷰 사진')}" class="review-photo">` : '';
            return `
                <article class="popup-review" id="hot${index + 1}">
                    <div class="review-header">
                        <img src="${show.poster}" alt="${escapeHtml(show.title)} 포스터" class="thumbnail">
                        <div class="review">
                            <span class="category">${show.typeLabel} · ${escapeHtml(show.title)}</span>
                            <h3 class="rmain">${escapeHtml(oneline)}</h3>
                            <p class="ruser">${escapeHtml(review.user)}</p>
                            <p class="rating">${makeStars(review.rating)} (${review.rating.toFixed(1)})</p>
                        </div>
                    </div>
                    ${photo}
                    <p class="rcontent">${escapeHtml(review.content)}</p>
                    <p class="rdate">${formatDate(review.date)}</p>
                </article>`;
        }).join('');
    })
    .catch(error => {
        hotListBox.innerHTML = '<p>리뷰를 불러오지 못했습니다.</p>';
        console.error('[실패]', error);
    });