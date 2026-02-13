const heart = document.getElementById("heart");
const message = document.getElementById("message");
const board = document.getElementById("board");

board.addEventListener("contextmenu", (e) => {
  e.preventDefault();
});

heart.addEventListener("click", () => {

  message.textContent = "Este es TU propio buscaminas, hecho a manita :'v, disfrútalo :D.";
  heart.textContent = "💣";
  board.classList.remove("hidden");
  board.classList.add("fade-in");
  board.innerHTML = "";
  board.style.transform = "none";
  board.style.opacity = "1";
  board.style.transition = "none";

  const rows = 8;
  const cols = 8;
  const totalCells = rows * cols;
  const totalBombs = 15;

  let bombPositions = [];
  let cells = [];
  let gameOver = false;
  let secondChanceUsed = false;
  let openedCount = 0;

  while (bombPositions.length < totalBombs) {
    let randomIndex = Math.floor(Math.random() * totalCells);
    if (!bombPositions.includes(randomIndex)) {
      bombPositions.push(randomIndex);
    }
  }

  for (let i = 0; i < totalCells; i++) {

    const cell = document.createElement("div");
    cell.textContent = "⬜";

    cell.addEventListener("click", () => {
      if (gameOver) return;
      if (cell.textContent === "🥭") return;
      revealCell(i);
    });

    cell.addEventListener("contextmenu", () => {
      if (gameOver) return;

      if (cell.textContent === "⬜") {
        cell.textContent = "🥭";
      } else if (cell.textContent === "🥭") {
        cell.textContent = "⬜";
      }
    });

    board.appendChild(cell);
    cells.push(cell);
  }

  function revealCell(i) {

    const cell = cells[i];
    if (!cell || cell.textContent !== "⬜") return;

    if (bombPositions.includes(i)) {

      if (!secondChanceUsed) {
        secondChanceUsed = true;
        playCinematic(() => {
          cell.textContent = "🥭";
        });
        return;
      }

      cell.textContent = "💣";
      gameOver = true;
      revealAllBombs();
      return;
    }

    const row = Math.floor(i / cols);
    const col = i % cols;

    let bombCount = 0;

    for (let r = -1; r <= 1; r++) {
      for (let c = -1; c <= 1; c++) {

        if (r === 0 && c === 0) continue;

        const newRow = row + r;
        const newCol = col + c;

        if (
          newRow >= 0 &&
          newRow < rows &&
          newCol >= 0 &&
          newCol < cols
        ) {
          const neighborIndex = newRow * cols + newCol;
          if (bombPositions.includes(neighborIndex)) {
            bombCount++;
          }
        }
      }
    }

    if (bombCount === 0) {

      cell.textContent = "";
      cell.style.backgroundColor = "#ddd";
      spawnSakura(cell);
      openedCount++;

      for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {

          const newRow = row + r;
          const newCol = col + c;

          if (
            newRow >= 0 &&
            newRow < rows &&
            newCol >= 0 &&
            newCol < cols
          ) {
            const neighborIndex = newRow * cols + newCol;
            if (cells[neighborIndex].textContent === "⬜") {
              revealCell(neighborIndex);
            }
          }
        }
      }

      checkWin();

    } else {

      cell.textContent = bombCount;
      spawnSakura(cell);
      openedCount++;
      checkWin();
    }
  }
  function showWinScreen() {

  const overlay = document.createElement("div");
  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.backgroundColor = "black";
  overlay.style.display = "flex";
  overlay.style.flexDirection = "column";
  overlay.style.alignItems = "center";
  overlay.style.justifyContent = "center";
  overlay.style.color = "white";
  overlay.style.zIndex = "999";
  overlay.style.opacity = "0";
  overlay.style.transition = "opacity 1s ease";

  document.body.appendChild(overlay);

  setTimeout(() => {
    overlay.style.opacity = "1";
  }, 100);

  const clearText = document.createElement("div");
  clearText.textContent = "CLEAR!";
  clearText.style.fontSize = "60px";
  clearText.style.marginBottom = "40px";

  overlay.appendChild(clearText);

  setTimeout(() => {

    overlay.innerHTML = "";

    const letter = document.createElement("div");
    letter.textContent = "💌";
    letter.style.fontSize = "70px";
    letter.style.cursor = "pointer";
    letter.style.transition = "transform 0.3s ease";

    letter.addEventListener("mouseenter", () => {
      letter.style.transform = "scale(1.2)";
    });

    letter.addEventListener("mouseleave", () => {
      letter.style.transform = "scale(1)";
    });

    overlay.appendChild(letter);

    letter.addEventListener("click", () => {

      overlay.innerHTML = "";

      const finalMessage = document.createElement("div");
      finalMessage.style.maxWidth = "500px";
      finalMessage.style.textAlign = "center";
      finalMessage.style.fontSize = "22px";
      finalMessage.style.lineHeight = "1.6";

      finalMessage.textContent = "Encontrarte fue una de las mejores cosas que me ha pasado, te cruzaste en mi camino y sin darnos cuenta empezamos a seguir al mismo rumbo, te fuiste acercando mas y mas hasta llevarte todo mi cariño, con tal solo de ser loq ue eres, ganaste un lugar enorme en mi corazon, te aprecio y amo como la persona que eres, aprecio demasiado nuestra relacion, gracias por hacerme reir incluso cuando estoy mal, y aunque tu pienses que no eres perfecta, ante mis ojos siempre seras la niña mas hermosa del mundo. Te amo y te adoro";

      overlay.appendChild(finalMessage);

    });

  }, 2000);
}

  function revealAllBombs() {

    let index = 0;

    const interval = setInterval(() => {

      if (index >= bombPositions.length) {
        clearInterval(interval);
        dropBoard();
        return;
      }

      const bombIndex = bombPositions[index];
      cells[bombIndex].textContent = "💣";
      cells[bombIndex].style.backgroundColor = "#400";

      index++;

    }, 400);
  }

  function dropBoard() {
    board.style.transition = "transform 1.2s ease, opacity 1.2s ease";
    board.style.transform = "translateY(250px) rotate(12deg)";
    board.style.opacity = "0";
  }

  function checkWin() {
    if (openedCount === totalCells - totalBombs) {
      gameOver = true;
      showWinScreen();
    }
  }

  function spawnSakura(cell) {

    const sakura = document.createElement("div");
    sakura.textContent = "🌸";
    sakura.style.position = "absolute";
    sakura.style.fontSize = "14px";
    sakura.style.pointerEvents = "none";
    sakura.style.opacity = "1";

    const rect = cell.getBoundingClientRect();
    sakura.style.left = rect.left + rect.width / 2 + "px";
    sakura.style.top = rect.top + rect.height / 2 + "px";

    document.body.appendChild(sakura);

    let move = 0;

    const interval = setInterval(() => {
      move += 1;
      sakura.style.top = rect.top - move + "px";
      sakura.style.opacity = 1 - move / 30;

      if (move > 30) {
        clearInterval(interval);
        sakura.remove();
      }
    }, 16);
  }

  function playCinematic(callback) {

    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.backgroundColor = "black";
    overlay.style.display = "flex";
    overlay.style.flexDirection = "column";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.color = "white";
    overlay.style.zIndex = "999";
    overlay.style.opacity = "0";
    overlay.style.transition = "opacity 1s ease";

    const heartAnim = document.createElement("div");
    heartAnim.textContent = "❤️";
    heartAnim.style.fontSize = "70px";
    heartAnim.style.transition = "transform 0.4s ease";

    const text = document.createElement("div");
    text.style.marginTop = "40px";
    text.style.fontSize = "28px";

    overlay.appendChild(heartAnim);
    overlay.appendChild(text);
    document.body.appendChild(overlay);

    setTimeout(() => overlay.style.opacity = "1", 100);

    let beats = 0;
    const beatInterval = setInterval(() => {
      heartAnim.style.transform = "scale(1.3)";
      setTimeout(() => heartAnim.style.transform = "scale(1)", 200);
      beats++;
      if (beats >= 3) clearInterval(beatInterval);
    }, 800);

    setTimeout(() => {
      heartAnim.textContent = "💔";
    }, 3500);

    setTimeout(() => {
      heartAnim.textContent = "❤️";
    }, 5000);

    setTimeout(() => {
      const phrase = "Aprovecha esta segunda oportunidad :b";
      let index = 0;

      const typeInterval = setInterval(() => {
        text.textContent += phrase[index];
        index++;
        if (index >= phrase.length) clearInterval(typeInterval);
      }, 100);
    }, 6500);

    setTimeout(() => overlay.style.opacity = "0", 9500);

    setTimeout(() => {
      overlay.remove();
      if (callback) callback();
    }, 10500);
  }

});