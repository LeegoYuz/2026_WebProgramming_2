import { Performance, Review, User } from "./models.js";
import { CATEGORY } from "./models.js";

export const performances = [
    new Performance(
        1,
        "미드나잇 : 액터뮤지션 <THE CHOICE>",
        CATEGORY.MUSICAL,
        "",
        4.2,
        41900,
        "res/02_Thumbnail_Midnight.png",
        "",
        ""
    ),

    new Performance(
        2,
        "<오페라의 유령> 40주년 스페셜 시즌",
        CATEGORY.MUSICAL,
        "",
        4.9,
        70000,
        "res/02_Thumbnail_PhantomOfOpera.png",
        "",
        ""
    ),

    new Performance(
        3,
        "프로젝트 르완다",
        CATEGORY.PLAY,
        "",
        5.0,
        25000,
        "res/02_Thumbnail_ProjectRwanda.png",
        "",
        ""
    ),

    new Performance(
        4,
        "<스위니토드> 10주년",
        CATEGORY.MUSICAL,
        "",
        4.4,
        41900,
        "res/02_Thumbnail_SweeneyTodd.png",
        "",
        ""
    )
];

export const reviews = [
    // 기존 리뷰에서 가져와서 채워야 함
];

// export const users = [...];