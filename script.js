const stations = document.querySelectorAll(".station");
const popup = document.getElementById("questions-popup");
const list = document.getElementById("questions-list");
const closeBtn = document.getElementById("close");

const questions = {
  1: [
    "اليوم الأول:	النور (وفصل بين النور والظلمة)",
    "اليوم الثاني: (السماء) وفصل المياه عن بعضها",
    "اليوم الثالث:	اليابسة، البحار، والنباتات",
    "اليوم الرابع:	الشمس، القمر، والنجوم",
    "اليوم الخامس:	الطيور والأسماك",
    "اليوم السادس:	الحيوانات البرية والإنسان",
    "اليوم السابع:	الله استراح وبارك هذا اليوم",
  ],
  2: [ "جد ورقة الفضيلة واكتب موقف يمثلها:","المحبة", "الصبر", "السلام", "الامانة", "التواضع"],
  3: [
    " الفلك؟",
    "شعر طويل؟",
    " خان يسوع؟",
    "ثلاثة ايام بفم الحوت؟",
    "واجه عملاق بحجر؟",
    "جراد وعسل؟",
    "مشى على الماء بمعجزة؟",
    "كان في جب الاسود؟",
    "بشر مريم العذراء بيسوع المسيح؟",
  ],
  4: [
    ":فك الشيفرة من الورقة ",
    "ما هي الجملة المخفية؟",
  ],
  5: [
    "كونوا نور العالم",
    "احبو اعداءكم",
    "اكرم اباك وامك",
    "'افرحوا في الرب'",
  ],
  6: [":سحب ورقة ونقاش الفريق حول حل لهذا الموقف",
    "موقف: أحد زعل منك",
    "موقف: أحد كذب عليك",
    "موقف: أحد طلب مساعدة",
    "موقف: أحد تجاهلك",
    "موقف: أحد محتاج دعم",
    "موقف: أحد أخطأ بحقك",
    "موقف: أحد فرح بنجاحك",
    "موقف: أحد طلب نصيحة",
    "موقف: أحد خائف",
  ],
};

stations.forEach((station) => {
  station.addEventListener("click", () => {
    const id = station.getAttribute("data-id");
    list.innerHTML = "";
    questions[id].forEach((q) => {
      const li = document.createElement("li");
      li.textContent = q;
      list.appendChild(li);
    });
    popup.style.display = "block";
  });
});

closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});
