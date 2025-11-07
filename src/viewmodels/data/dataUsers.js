const conversations = [
    {
        id: 1,
        user: {
            name: "Nguyễn Thị nguyen",
            username: "qquynh104",
            avatar: "https://i.pravatar.cc/150?img=1"
        },
        messages: [
            { from: "them", text: "Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!, Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!,Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!", time: "1h" },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn,Chào Quỳnh, rất vui gặp bạnChào Quỳnh, rất vui gặp bạnChào Quỳnh, rất vui gặp bạnChào Quỳnh, rất vui gặp bạnChào Quỳnh, rất vui gặp bạnChào Quỳnh, rất vui gặp bạnChào Quỳnh, rất vui gặp bạnChào Quỳnh, rất vui gặp bạnChào Quỳnh, rất vui gặp bạnChào Quỳnh, rất vui gặp bạnChào Quỳnh, rất vui gặp bạnChào Quỳnh, rất vui gặp bạn!", time: "58p" },
            { from: "them", text: "Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!", time: "1h" },
            { from: "me", text: "Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!", time: "58p" },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn!", time: "58p" },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn!", time: "58p", seen: true },
            { from: "them", text: "Chào bạn, mình là Quỳnh. Rất vui được làm quen với bạn!", time: "1h", seen: true },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn!", time: "58p", seen: true },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn!", time: "58p", seen: true },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn!", time: "58p", seen: true },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn!", time: "58p", seen: true },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn!", time: "58p", seen: true },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn!", time: "58p", seen: true },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn!", time: "58p", seen: true },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn!", time: "58p", seen: true },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn!", time: "58p", seen: true },
            { from: "me", text: "Chào Quỳnh, rất vui gặp bạn!", time: "58p", seen: true },
        ]
    },
    {
        id: 2,
        user: {
            name: "Lê Duy Đức",
            username: "_lee.duy_",
            avatar: "https://i.pravatar.cc/150?img=2"
        },
        messages: [
            { from: "them", text: "Xin chào, mình là Duy. Hy vọng chúng ta có thể kết bạn!", time: "2h" },
            { from: "me", text: "Chào Duy nhé!", time: "1h", seen: true },
        ]
    },
    {
        id: 3,
        user: {
            name: "Nguyen Phi nguyen",
            username: "mint_fee203",
            avatar: "https://i.pravatar.cc/150?img=3"
        },
        messages: [
            { from: "them", text: "Chào bạn, mình là Phi. Rất vui được làm quen với bạn!", time: "1h" }
        ]
    },
    {
        id: 4,
        user: {
            name: "Hồ Thế Luân",
            username: "htheluan",
            avatar: "https://i.pravatar.cc/150?img=4"
        },
        messages: [
            { from: "them", text: "Xin chào, mình là Luân. Hy vọng chúng ta có thể kết bạn!", time: "1h" }
        ]
    },
    {
        id: 5,
        user: {
            name: "Thien Nhan",
            username: "thien_nhan_2k_bar",
            avatar: "https://i.pravatar.cc/150?img=5"
        },
        messages: [
            { from: "them", text: "Chào bạn, mình là Nhân. Rất vui được làm quen với bạn!", time: "1h " }
        ]
    },
    {
        id: 6,
        user: {
            name: "Tú Uyên",
            username: "_tuyyen__",
            avatar: "https://i.pravatar.cc/150?img=6"
        },
        messages: [
            { from: "them", text: "Xin chào, mình là Uyên. Hy vọng chúng ta có thể kết bạn!", time: "1h " }
        ]
    },
    {
        id: 7,
        user: {
            name: "Quân AT",
            username: "kun.0401",
            avatar: "https://i.pravatar.cc/150?img=7"
        },
        messages: [
            { from: "them", text: "Chào bạn, mình là Quân. Rất vui được làm quen với bạn!", time: "1h " }
        ]
    },
    {
        id: 8,
        user: {
            name: "Thư Thư",
            username: "anh_thu0506",
            avatar: "https://i.pravatar.cc/150?img=8"
        },
        messages: [
            { from: "them", text: "Xin chào, mình là Thư. Hy vọng chúng ta có thể kết bạn!", time: "1h " }
        ]
    },
    {
        id: 9,
        user: {
            name: "CSC Vietnam",
            username: "csc.vn",
            avatar: "https://i.pravatar.cc/150?img=9"
        },
        messages: [
            { from: "them", text: "Chào bạn, mình là CSC Vietnam. Rất vui được làm quen với bạn!", time: "1h " }
        ]
    },
    {
        id: 10,
        user: {
            name: "Việt Nam",
            username: "csc.vn",
            avatar: "https://i.pravatar.cc/150?img=10"
        },
        messages: [
            { from: "them", text: "Chào bạn, mình là Việt Nam. Rất vui được làm quen với bạn!", time: "1h " }
        ]
    },
    {
        id: 11,
        user: {
            name: "Anh hiếu",
            username: "csc.vn",
            avatar: "https://i.pravatar.cc/150?img=11"
        },
        messages: [
            { from: "them", text: "Chào bạn, mình là Anh Hiếu. Rất vui được làm quen với bạn!", time: "1h " }
        ]
    },
    {
        id: 12,
        user: {
            name: "anh Ánh",
            username: "csc.vn",
            avatar: "https://i.pravatar.cc/150?img=12"
        },
        messages: [
            { from: "them", text: "Chào bạn, mình là Ánh. Rất vui được làm quen với bạn!", time: "1h " }
        ]
    },
    {
        id: 13,
        user: {
            name: "CSC aaa",
            username: "csc.vn",
            avatar: "https://i.pravatar.cc/150?img=13"
        },
        messages: [
            { from: "them", text: "Chào bạn, mình là CSC aaa. Rất vui được làm quen với bạn!", time: "1h " }
        ]
    }
];

export default conversations;
