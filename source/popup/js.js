// открытие popup edit
document.getElementById('button').addEventListener("click", onClickButton); //"слушает" клик

function onClickButton(event) {   // функция ивента после клика
  event.preventDefault();  // без перезагрузки страницы
  document.getElementById('popup').style.cssText = "display: flex;"; // смена дисплея с none на flex
}
// закрытие popup edit
document.getElementById('button_close').addEventListener("click", onClickButtonClose); // закрытие
function onClickButtonClose(event) {  // клик по кнопке закрыть
  event.preventDefault();
  document.getElementById('popup').style.cssText = "display: none;";
}
// popup edit
document.getElementById('main-form').addEventListener("submit", checkForm);
function checkForm(event) {
  event.preventDefault();
  var el = document.getElementById('main-form');
  var new_name = el.Field_1.value;
  var new_title = el.Field_2.value;

  document.getElementById('popup').style.cssText = "display: none;";

  document.getElementById('profile_info__1').innerHTML = new_name;
  document.getElementById('profile_info__2').innerHTML = new_title;
}

// массив с местами из блока "элементы"

//объявление элементов массива как узлы
  // var mas = [document.getElementById('element_1'), document.getElementById('element_2'), document.getElementById('element_3'), document.getElementById('element_4'), document.getElementById('element_5')];
  // mas[5] = document.getElementById('element_new');

// объявление массива по 1 элементу
  // var mas_el1 = [document.getElementById('element_1__src').src, document.getElementById('element_1').innerText];
  // var mas_el2 = [document.getElementById('element_2__src').src, document.getElementById('element_2').innerText];
  // var mas_el3 = [document.getElementById('element_3__src').src, document.getElementById('element_3').innerText];
  // var mas_el4 = [document.getElementById('element_4__src').src, document.getElementById('element_4').innerText];
  // var mas_el5 = [document.getElementById('element_5__src').src, document.getElementById('element_5').innerText];
  // var mas = [mas_el1, mas_el2, mas_el3, mas_el4, mas_el5];

//объявление массива через цикл. Кол-во повторений вручную
var mas = [0];
for (let i = 1; i <= 5; ++i) {
  el_title_i='element_'+i;
  el_src_i='element_'+i+'__src';
  mas [i-1] = [document.getElementById(el_src_i).src, document.getElementById(el_title_i).innerText];
}
console.log(mas);

// найти как выводить на экран еще один элемент из массива
console.log (document.getElementById('element_new').innerHTML);

// открытие popup add
document.getElementById('button_add').addEventListener("click", onClickButton_add);
function onClickButton_add(event) {
  event.preventDefault();
  document.getElementById('popup_add').style.cssText = "display: flex;";
}
// закрытие popup add
document.getElementById('button_close_add').addEventListener("click", onClickButtonClose_add);
function onClickButtonClose_add(event) {
  event.preventDefault();
  document.getElementById('popup_add').style.cssText = "display: none;";
}
// popup add
document.getElementById('add-form').addEventListener("submit", checkForm_add);
function checkForm_add(event_add) {
  event_add.preventDefault();
  var el = document.getElementById('add-form');
  var new_mesto = el.Field_1.value;
  var new_URL = el.Field_2.value;

  document.getElementById('popup_add').style.cssText = "display: none;";

  document.getElementById('popup_img').style.cssText = "display: block;";
  if ((new_mesto !== '') && (new_URL !== '')) {
    document.getElementById('popup_img_url').src = new_URL; // замена картинки
    document.getElementById('popup_img_url_text').innerHTML = new_mesto; // замена наименования\
    // внесение в массив места (метод popup)
    document.getElementById('element_new').style.cssText = "display: block;";
    document.getElementById('element_new_img').src = new_URL;
    document.getElementById('element_new__title').innerHTML =  new_mesto;
    // внесение в массив нового места
    var mas_el_new = [new_URL,new_mesto];
    mas.push (mas_el_new);
    console.log(mas);
    // вывод нового места из массива в разметку

  }
  else if (new_URL !== '') {
    document.getElementById('popup_img_url').src = new_URL;
    document.getElementById('popup_img_url_text').innerHTML = '';
    // внесение в массив места (метод popup)
    document.getElementById('element_new').style.cssText = "display: block;";
    document.getElementById('element_new_img').src = new_URL;
    document.getElementById('element_new__title').innerHTML = '';
    // внесение в массив нового места
    var mas_el_new = [new_URL,''];
    mas.push (mas_el_new);
    console.log(mas);
    // вывод нового места из массива в разметку

  }
  else if (new_mesto !== '') {
    document.getElementById('popup_img_url').src = 'https://i.pinimg.com/originals/21/fc/e8/21fce87f9b93fec74d4e73c161f3fefe.jpg';
    document.getElementById('popup_img_url_text').innerHTML = new_mesto;
    document.getElementById('element_new__title').innerHTML = new_mesto;
    // внесение в массив места (метод popup)
    document.getElementById('element_new').style.cssText = "display: block;";
    document.getElementById('element_new__title').innerHTML = new_mesto;
    // внесение в массив нового места
    var mas_el_new = ['' , new_mesto];
    mas.push (mas_el_new);
    console.log(mas);
    // вывод нового места из массива в разметку

  }
  else {
    document.getElementById('popup_img_url').src = 'https://i.pinimg.com/originals/21/fc/e8/21fce87f9b93fec74d4e73c161f3fefe.jpg';
    document.getElementById('popup_img_url_text').innerHTML = 'Введите наименование';
  }
  // очистка поля формы не получается
}

// закрытие popup img
document.getElementById('button_close_img').addEventListener("click", onClickButtonClose_img);
function onClickButtonClose_img(event) {
  event.preventDefault();
  document.getElementById('popup_img').style.cssText = "display: none;";
}
