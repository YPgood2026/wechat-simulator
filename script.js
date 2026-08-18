console.log("微信模拟器已启动！");
document.querySelectorAll('.chat-item').forEach(item => {
    item.addEventListener('click', function() {
        alert('你点击了: ' + this.textContent);
    });
});
