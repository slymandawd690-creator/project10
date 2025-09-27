// تجربة الكيمياء
const chemBtn = document.querySelector("#chemBtn");
const chemResult = document.querySelector("#chemResult");

if (chemBtn) {
  chemBtn.addEventListener("click", () => {
    chemResult.innerHTML = `
      🧪 تم مزج <b>الخل</b> + <b>بيكربونات الصوديوم</b>  
      <br> ✅ ناتج التفاعل: <span style="color:green;">غاز ثاني أكسيد الكربون</span>
    `;
  });
}

// تجربة الفيزياء
// تجربة السقوط الحر
const fallBtn = document.querySelector("#fallBtn");
const ball = document.querySelector("#ball");
if (fallBtn && ball) {
  fallBtn.addEventListener("click", () => {
    ball.style.transition = "top 1.2s cubic-bezier(.5,1.8,.5,1)";
    ball.style.top = "140px";
    setTimeout(() => {
      alert("💡 قانون نيوتن للجاذبية: الأجسام تسقط نحو الأرض بفعل الجاذبية!");
      ball.style.transition = "none";
      ball.style.top = "10px";
    }, 1400);
  });
}

// تجربة البندول البسيط
const pendulumBtn = document.getElementById("pendulumBtn");
const pendulumBob = document.getElementById("pendulumBob");
const pendulumString = document.getElementById("pendulumString");
let pendulumInterval;
if (pendulumBtn && pendulumBob && pendulumString) {
  pendulumBtn.addEventListener("click", () => {
    let angle = -30;
    let direction = 1;
    clearInterval(pendulumInterval);
    pendulumInterval = setInterval(() => {
      pendulumBob.style.transform = `rotate(${angle}deg)`;
      pendulumString.style.transform = `rotate(${angle}deg)`;
      angle += direction * 2;
      if (angle > 30 || angle < -30) direction *= -1;
    }, 30);
    setTimeout(() => {
      clearInterval(pendulumInterval);
      pendulumBob.style.transform = "rotate(0deg)";
      pendulumString.style.transform = "rotate(0deg)";
      alert("💡 تجربة البندول: الحركة التوافقية البسيطة!");
    }, 2200);
  });
}

// تجربة الكهرباء الساكنة
const staticBtn = document.getElementById("staticBtn");
const balloon = document.getElementById("balloon");
const staticResult = document.getElementById("staticResult");
if (staticBtn && balloon && staticResult) {
  staticBtn.addEventListener("click", () => {
    balloon.style.transition = "transform 0.5s";
    balloon.style.transform = "translateX(-40px) rotate(-10deg)";
    staticResult.innerHTML = "✨ انجذاب قصاصة ورق للبالون بسبب الكهرباء الساكنة!";
    setTimeout(() => {
      balloon.style.transform = "translateX(0) rotate(0)";
      staticResult.innerHTML = "";
    }, 1500);
  });
}

// تفاعل العناصر الكيميائية (الهيدروجين والأكسجين)
const element1 = document.getElementById("element1");
const element2 = document.getElementById("element2");
const mixBtn = document.getElementById("mixElementsBtn");
const mixResult = document.getElementById("mixResult");

if (element1 && element2 && mixBtn && mixResult) {
  mixBtn.addEventListener("click", () => {
    const val1 = element1.value;
    const val2 = element2.value;
    if (!val1 || !val2) {
      mixResult.innerHTML = "<span style='color:red;'>يرجى اختيار عنصرين!</span>";
      return;
    }
    // تفاعلات معروفة
    if ((val1 === "H" && val2 === "O") || (val1 === "O" && val2 === "H")) {
      mixResult.innerHTML =
        "<span style='color:blue;'>💧 تم دمج <b>الهيدروجين</b> و<b>الأكسجين</b>!<br>الناتج: <b>ماء (H<sub>2</sub>O)</b></span>";
    } else if ((val1 === "Na" && val2 === "Cl") || (val1 === "Cl" && val2 === "Na")) {
      mixResult.innerHTML =
        "<span style='color:orange;'>🧂 تم دمج <b>الصوديوم</b> و<b>الكلور</b>!<br>الناتج: <b>ملح الطعام (NaCl)</b></span>";
    } else if ((val1 === "C" && val2 === "O") || (val1 === "O" && val2 === "C")) {
      mixResult.innerHTML =
        "<span style='color:brown;'>🌫️ تم دمج <b>الكربون</b> و<b>الأكسجين</b>!<br>الناتج: <b>ثاني أكسيد الكربون (CO<sub>2</sub>)</b></span>";
    } else if ((val1 === "N" && val2 === "H") || (val1 === "H" && val2 === "N")) {
      mixResult.innerHTML =
        "<span style='color:#0077b6;'>🧪 تم دمج <b>النيتروجين</b> و<b>الهيدروجين</b>!<br>الناتج: <b>الأمونيا (NH<sub>3</sub>)</b></span>";
    } else if (val1 === val2) {
      if (val1 === "H") {
        mixResult.innerHTML =
          "<span style='color:purple;'>تم دمج ذرتي <b>الهيدروجين</b>!<br>الناتج: <b>غاز الهيدروجين (H<sub>2</sub>)</b></span>";
      } else if (val1 === "O") {
        mixResult.innerHTML =
          "<span style='color:green;'>تم دمج ذرتي <b>الأكسجين</b>!<br>الناتج: <b>غاز الأكسجين (O<sub>2</sub>)</b></span>";
      } else if (val1 === "Cl") {
        mixResult.innerHTML =
          "<span style='color:limegreen;'>تم دمج ذرتي <b>الكلور</b>!<br>الناتج: <b>غاز الكلور (Cl<sub>2</sub>)</b></span>";
      } else if (val1 === "Na") {
        mixResult.innerHTML =
          "<span style='color:#bfa100;'>تم دمج ذرتي <b>الصوديوم</b>!<br>الناتج: <b>معدن الصوديوم (Na<sub>2</sub>)</b></span>";
      } else if (val1 === "C") {
        mixResult.innerHTML =
          "<span style='color:#444;'>تم دمج ذرتي <b>الكربون</b>!<br>الناتج: <b>جزيء الكربون (C<sub>2</sub>)</b></span>";
      } else if (val1 === "N") {
        mixResult.innerHTML =
          "<span style='color:#005f73;'>تم دمج ذرتي <b>النيتروجين</b>!<br>الناتج: <b>غاز النيتروجين (N<sub>2</sub>)</b></span>";
      }
    } else {
      mixResult.innerHTML = "<span style='color:gray;'>لا يوجد تفاعل معروف بين هذين العنصرين.</span>";
    }
  });
}
