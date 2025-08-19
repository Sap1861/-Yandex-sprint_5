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
var mas = [document.getElementById('element_1'), document.getElementById('element_2'), document.getElementById('element_3'), document.getElementById('element_4'), document.getElementById('element_5')];
console.log(mas);
mas[5] = document.getElementById('element_new');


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
    // внесение в массив места
    document.getElementById('element_new').style.cssText = "display: block;";
    document.getElementById('element_new_img').src = new_URL;
    document.getElementById('element__title_new').innerHTML = new_mesto;
  }
  else if (new_URL !== '') {
    document.getElementById('popup_img_url').src = new_URL;
    document.getElementById('popup_img_url_text').innerHTML = '';
    // внесение в массив места
    document.getElementById('element_new').style.cssText = "display: block;";
    document.getElementById('element_new_img').src = new_URL;
    document.getElementById('element__title_new').innerHTML = '';
  }
  else if (new_mesto !== '') {
    document.getElementById('popup_img_url').src = 'https://i.pinimg.com/originals/21/fc/e8/21fce87f9b93fec74d4e73c161f3fefe.jpg';
    document.getElementById('popup_img_url_text').innerHTML = new_mesto;
    document.getElementById('element__title_new').innerHTML = new_mesto;
    // внесение в массив места
    document.getElementById('element_new').style.cssText = "display: block;";
    document.getElementById('element__title_new').innerHTML = new_mesto;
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
