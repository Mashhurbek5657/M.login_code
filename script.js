const body = document.body;
const btn = document.getElementById('darkBtn');

btn.addEventListener('click', () => {
  body.classList.toggle('dark');

  if (body.classList.contains('dark')) {
    btn.textContent = 'LIGHT';
  } else {
    btn.textContent = 'DARK';
  }
});




let allData = [];

async function getData() {
    const username = document.querySelector("#username").value.trim();
    const wrapperBox = document.querySelector("#card");

    if (!username) {
        wrapperBox.innerHTML = `<p style="color:red;">Ma'lumot kiriting!</p>`;
        return;
    }

    try {
        const res = await fetch(`https://api.github.com/users/${username}`);
        if (!res.ok) throw new Error("Bunday ma'lumot mavjud emas!");

        allData = [await res.json()];
        displayData(allData);

    } catch (err) {
        wrapperBox.innerHTML = `<div>
                    <img style="width: 350px;" src="./image/404-internet-error-page-icon-404-number-symbol-free-vector.jpg" alt="">
                    <p style="color:red; font-family: sans-serif; font-size: 20px;">${err.message}</p>
                </div>`;
    }
}

function displayData(data) {
    const wrapperBox = document.querySelector("#card");
    wrapperBox.innerHTML = "";

    data.forEach((item) => {
        const wrapperItem = document.createElement("div");
        wrapperItem.setAttribute("class", "item-wrapper");
        wrapperItem.innerHTML = `
            <div class="gitasos">
                <div class="ims">
                    <img src=${item.avatar_url} alt="">
                </div>
                <div class="cos">
                    <div class="car">
                        <div>
                            <h2>${item.name}</h2>
                            <a class="a-herf" href="https://github.com/${item.login}"><p>${item.url}</p></a>
                        </div>
                    </div>
                    <div class="bosh">
                        <p>${item.bio}</p>
                    </div>
                    <div class="oon">
                        <div>
                            <p>Repos</p>
                            <h1>${item.public_repos}</h1>
                        </div>
                        <div>
                            <p>Followers</p>
                            <h1>${item.following}</h1>
                        </div>
                        <div>
                            <p>Following</p>
                            <h1>${item.followers}</h1>
                        </div>
                    </div>
                    <div class="son">
                        <div class="king">
                            <div><img class="imgs2" src="./image/Shape.png" alt=""> <p>${item.location}</p></div>
                            <br>
                                <div><img class="imgs2" src="./image/002-url.png" alt=""> <p class="p2">${item.twitter_username}</p></div>
                        </div>
                        <div class="king">
                            <div><img class="imgs2" src="./image/Path.png" alt=""> <p>${item.twitter_username}</p></div>
                            <br>
                                <div><img class="imgs2" src="./image/001-office-building.png" alt=""><p>${item.company}</p></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        wrapperBox.append(wrapperItem);
    });
}