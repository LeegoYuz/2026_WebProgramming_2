// 공연 분류
export const CATEGORY = Object.freeze({
    MUSICAL: 0,
    PLAY: 1
    // 분류 필요 시 추가
});

// 극 클래스
export class Performance {
    /**
     * @param {number} id   // 고유 id (Primal Key)
     * @param {string} title    // 제목
     * @param {number} category // 카테고리 (위 CATEGORY를 참조하기 위한 인덱스 넘버로 관리, 뮤지컬 -> 0 등)
     * @param {string} description  // 극 설명
     * @param {number} averageRating    // 평균 별점 (0~5 사이 실수)
     * @param {number} price    // 가격
     * @param {string} thumbnail // 포스터 썸네일 url
     * @param {string} startDate    // 공연 시작 일자 (저장 형태: yyyy-mm-dd)
     * @param {string} endDate  // 공연 종료 일자 (저장 형태: yyyy-mm-dd)
     */
    constructor(
        id,
        title,
        category,
        description,
        averageRating,
        price,
        thumbnail,
        startDate,
        endDate
    ) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.description = description;
        this.averageRating = averageRating;
        this.price = price;
        this.thumbnail = thumbnail;

        this.startDate = startDate;
        this.endDate = endDate;
    }
}

// 리뷰 클래스
export class Review {
    /**
     * @param {number} id // 리뷰 고유 id (Primal Key)
     * @param {number} performanceId // 공연 id (극 클래스에서 받아오는 Foreign Key)
     * @param {string} userId // 작성자 id (유저 클래스에서 받아오는 Foreign Key)
     * @param {string} watchedDate // 관람일 (yyyy-mm-dd)
     * @param {number} rating // 별점 (0~5 사이 실수)
     * @param {string} shortComment // 제목 코멘트 (리뷰 작성란에 들어가는 그거)
     * @param {string} content // 리뷰 상세 내용
     * @param {string[]} photos // url로 저장하든 파일명으로 저장하든... 알아서 해 주세요
     * @param {number} likes // 좋아요 눌린 개수
     */
    constructor(
        id,
        performanceId,
        userId,
        watchedDate,
        rating,
        shortComment,
        content,
        photos = [],
        likes = 0
    ) {
        this.id = id;

        this.performanceId = performanceId;

        this.userId = userId;
        this.watchedDate = watchedDate;

        this.rating = rating;
        this.shortComment = shortComment;
        this.content = content;

        this.photos = photos;

        this.likes = likes;
    }

    hasPhoto() {
        return this.photos.length > 0;
    }

    addLike() {
        this.likes++;
    }
}

// 유저 클래스
export class User {
    // 로그인 작성하면서 구현하지 않았을지?? 넣어주세요
}