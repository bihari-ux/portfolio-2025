document.documentElement.classList.add("js");
document.querySelectorAll("[data-me]").forEach(function (i) {
  i.src = document.querySelector(".ring img").src;
});
var P = [
  "home",
  "about",
  "skills",
  "projects",
  "demos",
  "journey",
  "resume",
  "contact",
];
function show(h) {
  if (P.indexOf(h) < 0) h = "home";
  document.querySelectorAll("section").forEach(function (e) {
    e.classList.toggle("show", (e.dataset.p || e.id) === h);
  });
  document.querySelectorAll("nav a").forEach(function (a) {
    a.classList.toggle("on", a.getAttribute("href") === "#" + h);
  });
  scrollTo({ top: 0, behavior: "instant" });
}
document.addEventListener("click", function (e) {
  var a = e.target.closest('a[href^="#"]');
  if (!a) return;
  e.preventDefault();
  var h = a.getAttribute("href").slice(1);
  try {
    history.replaceState(null, "", "#" + h);
  } catch (x) {}
  show(h);
});
addEventListener("hashchange", function () {
  show(location.hash.slice(1));
});
show(location.hash.slice(1));
var R = [
    "MERN Stack Developer",
    "React Developer",
    "Node.js Developer",
    "Problem Solver",
  ],
  r = 0,
  n = 0,
  d = 1,
  T = document.getElementById("type");
if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
  (function t() {
    n += d;
    T.textContent = R[r].slice(0, n);
    var w = 80;
    if (n === R[r].length) {
      d = -1;
      w = 1600;
    } else if (n === 0) {
      d = 1;
      r = (r + 1) % R.length;
    }
    setTimeout(t, w);
  })();

var $ = function (i) {
  return document.getElementById(i);
};
function count() {
  var l = $("tl").children,
    d = $("tl").querySelectorAll(".done").length;
  $("tc").textContent = l.length
    ? d + " of " + l.length + " done"
    : "No tasks yet.";
}
$("tf").addEventListener("submit", function (e) {
  e.preventDefault();
  var v = $("ti").value.trim();
  if (!v) return;
  var li = document.createElement("li"),
    t = document.createElement("span"),
    k = document.createElement("button"),
    x = document.createElement("button");
  t.textContent = v;
  k.textContent = "✓";
  x.textContent = "✕";
  k.type = x.type = "button";
  k.onclick = function () {
    t.classList.toggle("done");
    count();
  };
  x.onclick = function () {
    li.remove();
    count();
  };
  li.append(t, k, x);
  $("tl").append(li);
  $("ti").value = "";
  count();
});
function calc() {
  var a = $("c1").value,
    b = $("c2").value,
    o = $("op").value;
  if (a === "" || b === "") {
    $("co").textContent = "Enter both numbers";
    return;
  }
  a = +a;
  b = +b;
  var r =
    o === "+"
      ? a + b
      : o === "-"
        ? a - b
        : o === "×"
          ? a * b
          : b
            ? a / b
            : null;
  $("co").textContent =
    r === null ? "Cannot divide by zero" : "= " + +r.toFixed(6);
}
function split() {
  var t = +$("bt").value,
    p = +$("bp").value;
  $("bo").textContent =
    t >= 0 && p >= 1 && Number.isInteger(p)
      ? "Each pays ₹" + (t / p).toFixed(2)
      : "Enter a valid amount and people";
}
["c1", "c2", "op"].forEach(function (i) {
  $(i).addEventListener("input", calc);
});
["bt", "bp"].forEach(function (i) {
  $(i).addEventListener("input", split);
});
calc();
split();
var Q = [
    ["Which is MERN's database?", ["MySQL", "MongoDB", "SQLite"], 1],
    ["Which builds the UI?", ["React", "Express", "Node"], 0],
    ["Express runs on?", ["Browser", "MongoDB", "Node.js"], 2],
  ],
  q = 0,
  sc = 0;
function quiz() {
  var z = $("qz");
  z.textContent = "";
  var p = document.createElement("p");
  z.append(p);
  function btn(t, f) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "btn";
    b.textContent = t;
    b.onclick = f;
    z.append(b);
  }
  if (q === Q.length) {
    p.textContent = "Score: " + sc + " / " + Q.length;
    btn("Play again", function () {
      q = sc = 0;
      quiz();
    });
    return;
  }
  p.textContent = Q[q][0];
  Q[q][1].forEach(function (o, i) {
    btn(o, function () {
      if (i === Q[q][2]) sc++;
      q++;
      quiz();
    });
  });
}
quiz();
$("cp").onclick = function () {
  var text = [].map
    .call(
      document.querySelectorAll(".paper header div, .paper details"),
      function (e) {
        return e.textContent;
      },
    )
    .join("\n\n");
  var h = document.querySelector(".paper header div");
  text =
    [h.children[0], h.children[1], h.children[2]]
      .map(function (e) {
        return e.textContent;
      })
      .join("\n") +
    [].map
      .call(document.querySelectorAll(".paper details"), function (d) {
        return (
          "\n\n" +
          [].map
            .call(d.querySelectorAll("summary,p,li"), function (e) {
              return e.innerHTML
                .replace(/<br>/g, "\n")
                .replace(/<[^>]+>/g, "")
                .replace(/&amp;/g, "&");
            })
            .join("\n")
        );
      })
      .join("");
  (navigator.clipboard
    ? navigator.clipboard.writeText(text)
    : Promise.reject()
  ).then(
    function () {
      $("cm").textContent = "Copied!";
    },
    function () {
      $("cm").textContent = "Copy blocked. Select the text and copy.";
    },
  );
};

document.querySelectorAll("[data-f]").forEach(function (b) {
  b.onclick = function () {
    var f = b.getAttribute("data-f");
    document.querySelectorAll("[data-f]").forEach(function (x) {
      x.classList.toggle("fill", x === b);
    });
    document.querySelectorAll("#projects article").forEach(function (a) {
      a.hidden = f !== "all" && a.getAttribute("data-k") !== f;
    });
  };
});
function all(o) {
  document.querySelectorAll(".paper details").forEach(function (x) {
    x.open = o;
  });
}
$("openall").onclick = function () {
  all(true);
};
$("closeall").onclick = function () {
  all(false);
};
document.querySelectorAll("[data-j]").forEach(function (b) {
  b.onclick = function () {
    var f = b.getAttribute("data-j");
    document.querySelectorAll("[data-j]").forEach(function (x) {
      x.classList.toggle("fill", x === b);
    });
    document.querySelectorAll("#journey .job").forEach(function (a) {
      a.hidden = f !== "all" && a.getAttribute("data-t") !== f;
    });
  };
});

function el(t, x, p, f) {
  var e = document.createElement(t);
  if (x != null) e.textContent = x;
  if (f) {
    e.type = "button";
    e.onclick = f;
  }
  if (p) p.append(e);
  return e;
}
var IT = [
    ["🍎", "Apples", 120],
    ["🥛", "Milk", 60],
    ["🍞", "Bread", 45],
    ["🥦", "Broccoli", 80],
    ["🍌", "Bananas", 50],
    ["🧀", "Cheese", 150],
  ],
  C = {};
function shop() {
  var s = $("shop");
  s.textContent = "";
  var q = $("ss").value.toLowerCase();
  IT.forEach(function (p, i) {
    if (p[1].toLowerCase().indexOf(q) < 0) return;
    var a = el("article", null, s);
    el("div", p[0] + " " + p[1] + " · ₹" + p[2], a);
    el("button", "Add to cart", a, function () {
      C[i] = (C[i] || 0) + 1;
      cart();
    }).className = "btn";
  });
}
function cart() {
  var c = $("cart"),
    t = 0,
    n = 0;
  c.textContent = "";
  Object.keys(C).forEach(function (i) {
    var p = IT[i],
      r = el("div", null, c);
    r.className = "line";
    t += p[2] * C[i];
    n += C[i];
    el("span", p[1] + " × " + C[i], r);
    el("button", "−", r, function () {
      if (!--C[i]) delete C[i];
      cart();
    });
    el("button", "+", r, function () {
      C[i]++;
      cart();
    });
  });
  $("total").textContent = n ? n + " items · Total ₹" + t : "Cart is empty";
}
$("ss").oninput = shop;
shop();
cart();
var M = [],
  NS = "http://www.w3.org/2000/svg",
  map = $("map");
function sv(t, a) {
  var e = document.createElementNS(NS, t);
  for (var k in a) e.setAttribute(k, a[k]);
  map.append(e);
}
function draw() {
  map.textContent = "";
  for (var x = 0; x <= 400; x += 40)
    sv("line", { x1: x, y1: 0, x2: x, y2: 240, stroke: "#27314f" });
  for (var y = 0; y <= 240; y += 40)
    sv("line", { x1: 0, y1: y, x2: 400, y2: y, stroke: "#27314f" });
  if (M.length > 1)
    sv(M.length > 2 ? "polygon" : "polyline", {
      points: M.join(" "),
      fill: M.length > 2 ? "#5eead433" : "none",
      stroke: "#5eead4",
      "stroke-width": 3,
    });
  M.forEach(function (p) {
    sv("circle", { cx: p[0], cy: p[1], r: 6, fill: "#f472b6" });
  });
  var d = 0,
    a = 0;
  M.forEach(function (p, i) {
    var n = M[(i + 1) % M.length];
    if (i < M.length - 1 || M.length > 2)
      d += Math.hypot(n[0] - p[0], n[1] - p[1]);
    a += p[0] * n[1] - n[0] * p[1];
  });
  $("mo").textContent =
    M.length +
    " points · " +
    (M.length > 2 ? "Perimeter " : "Distance ") +
    (d / 40).toFixed(2) +
    " km" +
    (M.length > 2 ? " · Area " + (Math.abs(a) / 3200).toFixed(2) + " km²" : "");
}
map.addEventListener("click", function (e) {
  var p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
    map.getScreenCTM().inverse(),
  );
  M.push([Math.round(p.x), Math.round(p.y)]);
  draw();
});
$("mu").onclick = function () {
  M.pop();
  draw();
};
$("mc").onclick = function () {
  M = [];
  draw();
};
draw();
var K = [
    ["Design UI", 0],
    ["Build API", 1],
    ["Set up database", 2],
  ],
  H = ["To do", "Doing", "Done"];
function kan() {
  var k = $("kan");
  k.textContent = "";
  H.forEach(function (t, c) {
    var col = el("div", null, k);
    el(
      "b",
      t +
        " (" +
        K.filter(function (x) {
          return x[1] === c;
        }).length +
        ")",
      col,
    );
    K.forEach(function (x, i) {
      if (x[1] !== c) return;
      var card = el("div", null, col);
      card.className = "line";
      el("span", x[0], card);
      if (c)
        el("button", "←", card, function () {
          x[1]--;
          kan();
        });
      if (c < 2)
        el("button", "→", card, function () {
          x[1]++;
          kan();
        });
      el("button", "✕", card, function () {
        K.splice(i, 1);
        kan();
      });
    });
  });
}
$("kf").addEventListener("submit", function (e) {
  e.preventDefault();
  var v = $("ki").value.trim();
  if (v) {
    K.push([v, 0]);
    $("ki").value = "";
    kan();
  }
});
kan();
document.querySelectorAll(".cf").forEach(function (f) {
  var w = f.querySelector(".wa"),
    g = f.querySelector(".gm"),
    E = encodeURIComponent;
  function upd() {
    var v = f.elements,
      t =
        "Name: " +
        v.name.value +
        "\nPhone: " +
        v.phone.value +
        "\nEmail: " +
        v.email.value +
        "\nMessage: " +
        v.msg.value;
    w.href = "https://wa.me/919262645718?text=" + E(t);
    g.href =
      "https://mail.google.com/mail/?view=cm&to=biharikumarrawat123@gmail.com&su=" +
      E("Portfolio enquiry from " + v.name.value) +
      "&body=" +
      E(t);
  }
  f.addEventListener("input", upd);
  f.addEventListener("submit", function (e) {
    e.preventDefault();
  });
  [w, g].forEach(function (a) {
    a.addEventListener("click", function (e) {
      upd();
      if (!f.reportValidity()) e.preventDefault();
    });
  });
});
document.querySelectorAll(".shot img").forEach(function (i) {
  i.parentNode.onclick = function () {
    var b = $("lb").querySelector("img");
    b.src = i.src;
    b.alt = i.alt;
    $("lb").showModal();
  };
});
$("lb").onclick = function () {
  $("lb").close();
};
