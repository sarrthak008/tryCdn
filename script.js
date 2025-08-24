

const frameCount = 651 // total frames

const loadImg = (imgNumber) => {
    let imgsrc = `https://cdn.jsdelivr.net/gh/sarrthak008/imgCdn@main/images/sarthak${imgNumber}.png`
    return imgsrc
}



    window.addEventListener("scroll", () => {
        let scrollTop = window.scrollY
        let reamaingScroll = document.body.scrollHeight - window.innerHeight
        let curPoint = scrollTop / reamaingScroll
        let imagNumber = Math.floor(curPoint * frameCount)

        document.getElementById("scrollImage").src = loadImg(imagNumber);

        console.log(loadImg(imagNumber));

    });
