// 每位朋友一行。可选字段 avatar 为头像地址，description 为一句话介绍。
const friends = [
    { name: 'Ringeal007 的个人网站', url: 'https://ringeal007.me' },
];

const friendList = document.getElementById('friends');
const cardTemplate = document.getElementById('friend-card');

for (const { name, url, avatar, description } of friends) {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    card.href = url;
    if (!['https:', 'http:'].includes(card.protocol)) continue;

    card.querySelector('.friend-name').textContent = name;
    card.querySelector('.friend-details').textContent = description || card.hostname;

    const initial = card.querySelector('.avatar');
    initial.textContent = Array.from(name)[0].toUpperCase();
    if (avatar) {
        const image = new Image();
        image.className = 'avatar';
        image.alt = '';
        image.loading = 'lazy';
        image.onerror = () => image.replaceWith(initial);
        image.src = avatar;
        initial.replaceWith(image);
    }

    friendList.appendChild(card);
}
