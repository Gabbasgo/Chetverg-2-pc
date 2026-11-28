(function(){
var st=document.getElementById('stage');
function fit(){var k=Math.min(document.documentElement.clientWidth/1280,1.6);
 if('zoom' in document.body.style){st.style.zoom=k}else{st.style.transform='scale('+k+')';st.style.width='1280px';document.body.style.height=(st.offsetHeight*k)+'px'}}
fit();addEventListener('resize',fit);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
function go(){document.querySelectorAll('.rv,.rs,.ri,.rb').forEach(function(el){io.observe(el)})}
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go);setTimeout(go,1500);
document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length<2)return;var t=document.querySelector(id);if(!t)return;e.preventDefault();
 var y=t.getBoundingClientRect().top+window.pageYOffset-(id==='#top'?0:0);window.scrollTo({top:y,behavior:'smooth'})})});
/* slider */
var sl=[].slice.call(document.querySelectorAll('#slider img')),i=0,busy=false;
function show(n){n=(n+sl.length)%sl.length;if(n===i||busy)return;var dir=n>i||(i===sl.length-1&&n===0)?1:-1;busy=true;var o=sl[i],m=sl[n];
 m.loading='eager';m.style.transition='none';m.style.translate=(36*dir)+'px 0';void m.offsetWidth;m.style.transition='';m.style.translate='';
 o.classList.remove('on');o.style.translate=(-36*dir)+'px 0';m.classList.add('on');i=n;setTimeout(function(){o.style.translate='';busy=false},650)}
document.getElementById('prev').onclick=function(){show(i-1)};document.getElementById('next').onclick=function(){show(i+1)};
document.addEventListener('keydown',function(e){var r=document.getElementById('slider').getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
var sx=null,s=document.getElementById('slider');s.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
s.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)show(d<0?i+1:i-1);sx=null});
/* form -> mail */
// === АВТОМАТИЧЕСКОЕ ФОРМАТИРОВАНИЕ НОМЕРА ===
document.getElementById('f2').addEventListener('input', function(e) {
    var val = this.value;
    
    // Если пользователь ввел букву или @ (значит, пишет Email), не форматируем как телефон
    if (/[a-zA-Z@]/.test(val)) {
        this.classList.remove('error');
        return;
    }
    
    var digits = val.replace(/\D/g, '');
    
    if (digits.length === 0) {
        this.value = '';
        return;
    }
    
    // Заменяем 8 на 7 в начале
    if (digits[0] === '8') {
        digits = '7' + digits.slice(1);
    } 
    // Если начали с 9 (например, 917...), подставляем 7
    else if (digits[0] === '9') {
        digits = '7' + digits;
    }
    
    // Ограничиваем длину 11 цифрами (не считая +)
    if (digits.length > 11) {
        digits = digits.slice(0, 11);
    }
    
    // Собираем красиво: +7 (XXX) XXX-XX-XX
    var formatted = '+7';
    if (digits.length > 1) {
        formatted += ' (' + digits.slice(1, 4);
    }
    if (digits.length >= 4) {
        formatted += ') ' + digits.slice(4, 7);
    }
    if (digits.length >= 7) {
        formatted += '-' + digits.slice(7, 9);
    }
    if (digits.length >= 9) {
        formatted += '-' + digits.slice(9, 11);
    }
    
    this.value = formatted;
});

// === ОБРАБОТКА ОТПРАВКИ ФОРМЫ ===
document.getElementById('f').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var f1 = document.getElementById('f1');
    var f2 = document.getElementById('f2');
    var agree = document.getElementById('agree');
    var submitBtn = this.querySelector('button[type="submit"]');
    var hasError = false;

    // 1. Сбрасываем старые ошибки
    f1.classList.remove('error');
    f2.classList.remove('error');
    agree.parentElement.classList.remove('error');

    // 2. Проверяем Имя
    if (!f1.value.trim()) {
        f1.classList.add('error');
        hasError = true;
    }

    // 3. Проверяем Контакт (Телефон или Email)
    var contactVal = f2.value.trim();
    if (!contactVal) {
        f2.classList.add('error');
        hasError = true;
    } else {
        var isEmail = /[a-zA-Z@]/.test(contactVal);
        if (isEmail) {
            // Если это Email, проверяем, что он похож на email
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal)) {
                f2.classList.add('error');
                hasError = true;
            }
        } else {
            // Если это телефон, проверяем, что в нем РОВНО 11 цифр
            var digits = contactVal.replace(/\D/g, '');
            if (digits.length !== 11) {
                f2.classList.add('error');
                hasError = true;
            }
        }
    }

    // 4. Проверяем Чекбокс
    if (!agree.checked) {
        agree.parentElement.classList.add('error');
        hasError = true;
    }

    // Если есть ошибки — трясем и останавливаемся
    if (hasError) {
        return; 
    }

    // 5. ОТПРАВКА НА FORMSPREE
    submitBtn.innerText = 'Отправка...';
    submitBtn.disabled = true; 

    var formData = new FormData(this);

    fetch('https://formspree.io/f/xvkknjoa', {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(function(response) {
        if (response.ok) {
            // === УСПЕШНАЯ ОТПРАВКА ===
            submitBtn.innerText = 'Спасибо, скоро вернёмся!';
            submitBtn.style.fontSize = '16px'; 
            submitBtn.style.fontWeight = '600'; 
            submitBtn.style.backgroundColor = '#D3DCB1'; 
            submitBtn.style.color = '#2E2E2E';           
            
            document.getElementById('f').reset();

            setTimeout(function() {
                submitBtn.innerText = 'Отправить';
                submitBtn.style.fontSize = '';       
                submitBtn.style.fontWeight = '';     
                submitBtn.style.backgroundColor = ''; 
                submitBtn.style.color = '';          
                submitBtn.disabled = false;          
            }, 1500); 

        } else {
            submitBtn.innerText = 'Ошибка. Попробуйте ещё раз';
            submitBtn.disabled = false;
        }
    })
    .catch(function(error) {
        console.error(error);
        submitBtn.innerText = 'Ошибка сети. Попробуйте ещё раз';
        submitBtn.disabled = false;
    });
});

// Убираем красный цвет при вводе
document.getElementById('f1').addEventListener('input', function() {
    this.classList.remove('error');
});
document.getElementById('f2').addEventListener('input', function() {
    this.classList.remove('error');
});
document.getElementById('agree').addEventListener('change', function() {
    this.parentElement.classList.remove('error');
});
var dn=document.getElementById('down'),ct=document.getElementById('contact');
function chk(){var k=st.getBoundingClientRect().width/1280,pastHero=window.pageYOffset>560*k,atForm=ct.getBoundingClientRect().top<innerHeight*.55;dn.classList.toggle('show',pastHero&&!atForm)}
addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk);chk();
})();
