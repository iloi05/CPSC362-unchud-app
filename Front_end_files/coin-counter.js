(function () {
    const css = `
    .coin-counter {
    position: absolute;
    top: 60px;
    right: 16px;
    z-index: 10;
    display: flex;
    align-items:center;
    gap: 8px;
    padding: 6px 16px 6px 8px;
    background: rgba(30, 36, 40, 0.85);
    border: 2px solid rgba(0, 0, 0, 0.35);
    border-radius: 10px;
    color: white;
    font-family: Copperplate, Arial, sans-serif;
    font-weight: bold;
    font-size: 18px;
    letter-spacing: 1px;
    line-height: 1;
    }
    .coin-counter img {
    width: 28px;
    height: 28px;
    display: block;
    image-rendering: pixelated;
    }`;

    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    const box = document.createElement("div");
    box.className = "coin-counter";
    box.title = "Choins";
    box.innerHTML =    `
        <img src="/assets/choin.png" alt="">
        <span id="coinCounterValue">0</span>`;
    document.body.appendChild(box);

    const valueEl = box.querySelector("#coinCounterValue");

    function format(n) {
        const abs = Math.abs(n);
        if (abs >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, "") + " M";
        if (abs >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, "") + " K";

        return String(Math.round(n * 100) / 100);
    }

    window.setCoinCounter = function (n) {
        valueEl.textContent = format(n);
    };

    window.refreshCoinCounter = function () {
        return fetch("/choin", { cache: "no-store" })
            .then(r => r.json())
            .then(data => window.setCoinCounter(data.choin))
            .catch((() => {}));
    };
    window.refreshCoinCounter();
}) ();