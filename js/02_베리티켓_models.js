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
    /**
     * @param {number} id // 고유 id (Primary Key)
     * @param {string} username // 로그인 아이디 (Review의 userId가 참조)
     * @param {string} password // 비밀번호
     * @param {string} name // 이름
     * @param {string} joinDate // 가입일 (yyyy-mm-dd)
     */
    constructor(id, username, password, name, joinDate) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.name = name;
        this.joinDate = joinDate;
    }

    // 비밀번호가 맞는지 확인
    checkPassword(password) {
        return this.password === password;
    }

    // 화면에 보여줄 가린 아이디 'berry123' → 'ber*****'
    maskedUsername() {
        return this.username.slice(0, 3) + '*****';
    }
}

// 유저 데이터 관리 클래스 (localStorage에 저장)
// users: 회원 목록
// username: 지금 로그인한 아이디
// isLoggedIn: 'true'이면 로그인 상태
// likedReviews_아이디: 그 아이디가 좋아요 누른 리뷰 id 목록
export class UserStore {
    constructor() {
        this.usersKey = 'users';
        this.loginKey = 'username';
        this.loggedInKey = 'isLoggedIn';
    }

    // 오늘 날짜 (yyyy-mm-dd)
    static today() {
        const now = new Date();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        return now.getFullYear() + '-' + month + '-' + day;
    }

    // 저장된 회원 전부 (User 객체 배열)
    getAll() {
        const list = JSON.parse(localStorage.getItem(this.usersKey)) || [];
        return list.map(u => new User(u.id, u.username, u.password, u.name, u.joinDate));
    }

    saveAll(users) {
        localStorage.setItem(this.usersKey, JSON.stringify(users));
    }

    // 아이디로 회원 찾기 (없으면 null)
    find(username) {
        return this.getAll().find(user => user.username === username) || null;
    }

    // 저장된 회원이 하나도 없을 때만 샘플 회원 넣기
    seed(sampleUsers) {
        if (this.getAll().length === 0) {
            this.saveAll(sampleUsers);
        }
    }

    // 회원가입: 성공하면 User, 같은 아이디가 있으면 null
    signup(username, password, name) {
        if (this.find(username)) return null;

        const users = this.getAll();
        const newUser = new User(Date.now(), username, password, name, UserStore.today());
        users.push(newUser);
        this.saveAll(users);
        return newUser;
    }

    // 로그인: 성공하면 User, 실패하면 null
    login(username, password) {
        const user = this.find(username);
        if (!user || !user.checkPassword(password)) return null;

        localStorage.setItem(this.loginKey, user.username);
        localStorage.setItem(this.loggedInKey, 'true');
        return user;
    }

    logout() {
        localStorage.removeItem(this.loginKey);
        localStorage.removeItem(this.loggedInKey);
    }

    isLoggedIn() {
        return localStorage.getItem(this.loggedInKey) === 'true';
    }

    // 로그인한 회원 (로그인 안 했으면 null)
    getLoginUser() {
        if (!this.isLoggedIn()) return null;
        return this.find(localStorage.getItem(this.loginKey));
    }

    // 회원탈퇴: 회원 정보, 작성한 리뷰, 좋아요 목록 삭제 후 로그아웃
    withdraw(username) {
        this.saveAll(this.getAll().filter(user => user.username !== username));

        const myReviews = JSON.parse(localStorage.getItem('myReviews')) || [];
        localStorage.setItem('myReviews', JSON.stringify(myReviews.filter(review => review.writer !== username)));

        localStorage.removeItem('likedReviews_' + username);
        this.logout();
    }
}